import json
from pathlib import Path

from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parents[1]
STATIC_DIR = ROOT / 'static'
OUTPUT_DIR = STATIC_DIR / 'responsive'
MANIFEST_PATH = STATIC_DIR / 'responsive-images.json'
VARIANT_WIDTHS = (480, 800, 1000)
RESAMPLING_FILTER = getattr(Image, 'Resampling', Image).LANCZOS


def main():
    manifest = {}

    for source in sorted(STATIC_DIR.rglob('*.webp')):
        if OUTPUT_DIR in source.parents:
            continue

        with Image.open(source) as opened_image:
            if getattr(opened_image, 'n_frames', 1) != 1:
                continue

            image = ImageOps.exif_transpose(opened_image)
            source_width, source_height = image.size
            has_alpha = image.mode in ('RGBA', 'LA') or 'transparency' in image.info
            output_mode = 'RGBA' if has_alpha else 'RGB'
            image = image.convert(output_mode)
            candidates = []

            for width in VARIANT_WIDTHS[:-1]:
                if width >= source_width:
                    continue
                height = round(source_height * width / source_width)
                variant = image.resize((width, height), RESAMPLING_FILTER)
                output_path = (
                    OUTPUT_DIR
                    / source.relative_to(STATIC_DIR).parent
                    / f'{source.stem}-{width}w.webp'
                )
                output_path.parent.mkdir(parents=True, exist_ok=True)
                variant.save(output_path, 'WEBP', quality=78, method=6)
                candidates.append({
                    'src': output_path.relative_to(ROOT).as_posix(),
                    'width': width,
                })

            if source_width <= VARIANT_WIDTHS[-1]:
                candidates.append({
                    'src': source.relative_to(ROOT).as_posix(),
                    'width': source_width,
                })
            else:
                width = VARIANT_WIDTHS[-1]
                height = round(source_height * width / source_width)
                variant = image.resize((width, height), RESAMPLING_FILTER)
                output_path = (
                    OUTPUT_DIR
                    / source.relative_to(STATIC_DIR).parent
                    / f'{source.stem}-{width}w.webp'
                )
                output_path.parent.mkdir(parents=True, exist_ok=True)
                variant.save(output_path, 'WEBP', quality=78, method=6)
                candidates.append({
                    'src': output_path.relative_to(ROOT).as_posix(),
                    'width': width,
                })

            manifest[source.relative_to(ROOT).as_posix()] = candidates

    MANIFEST_PATH.write_text(
        json.dumps(manifest, indent=2) + '\n',
        encoding='utf-8',
    )
    expected_variants = {
        candidate['src']
        for candidates in manifest.values()
        for candidate in candidates
        if candidate['src'].startswith('static/responsive/')
    }
    for generated_file in OUTPUT_DIR.rglob('*.webp'):
        if generated_file.relative_to(ROOT).as_posix() not in expected_variants:
            generated_file.unlink()
    print(f'Generated responsive variants for {len(manifest)} WebP images.')


if __name__ == '__main__':
    main()
