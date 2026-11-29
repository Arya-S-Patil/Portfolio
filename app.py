from flask import Flask, render_template, jsonify, request, send_from_directory
import json
import mimetypes
import os
from pathlib import Path
from urllib.parse import quote

mimetypes.add_type('image/webp', '.webp')

app = Flask(__name__)
app.config['SEND_FILE_MAX_AGE_DEFAULT'] = 60 * 60 * 24
with open(Path(app.root_path) / 'static' / 'responsive-images.json', encoding='utf-8') as manifest_file:
    RESPONSIVE_IMAGE_VARIANTS = json.load(manifest_file)


def responsive_srcset(image_path, max_width=None):
    variants = RESPONSIVE_IMAGE_VARIANTS.get(image_path.lstrip('/'))
    if not variants:
        return None
    if max_width is not None:
        variants = [variant for variant in variants if variant['width'] <= max_width]
    return ', '.join(
        f"{quote('/' + variant['src'], safe='/')} {variant['width']}w"
        for variant in variants
    )


app.jinja_env.globals['responsive_srcset'] = responsive_srcset

# Project data - organized for the specific grid layout
PROJECTS = [
    {
        'id': 'internship-project',
        'title': 'Summer Internship’26 ',
        'category': 'Internship Project',
        'category_slug': 'internship-project',
        'image': 'static/assets/Internship doc portfolio/internship doccument_-01.webp',
        'video': 'assets/projects/internship.mp4',
        'flip_text': 'Chennai Photo Biennale Foundation.',
        'description': 'Description:'
        'During my three-month (May 15- August 15 2026) internship at Chennai Photo Biennale Foundation, I worked across design, communication and space-making, contributing to projects involving print, exhibition signage, publications, documentation and event communication. Working closely with design, analogue processes and the team at CPB gave me the opportunity to explore design beyond the screen, from conceptualizing to executing and much more.',
        'images': [
            'static/assets/Internship doc portfolio/internship doccument_-01.webp',
            'static/assets/Internship doc portfolio/internship doccument_-02.webp',
            'static/assets/Internship doc portfolio/internship doccument_-03.webp',
            'static/assets/Internship doc portfolio/internship doccument_-04.webp',
            'static/assets/Internship doc portfolio/internship doccument_-05.webp',
            'static/assets/Internship doc portfolio/internship doccument_-06.webp',
            'static/assets/Internship doc portfolio/internship doccument_-07.webp',
            'static/assets/Internship doc portfolio/internship doccument_-08.webp',
            'static/assets/Internship doc portfolio/internship doccument_-09.webp',
            'static/assets/Internship doc portfolio/internship doccument_-10.webp',
            'static/assets/Internship doc portfolio/internship doccument_-11.webp',
            'static/assets/Internship doc portfolio/internship doccument_-12.webp',
            'static/assets/Internship doc portfolio/internship doccument_-13.webp',
            'static/assets/Internship doc portfolio/internship doccument_-14.webp',
            'static/assets/Internship doc portfolio/internship doccument_-15.webp',
            'static/assets/Internship doc portfolio/internship doccument_-16.webp',
            'static/assets/Internship doc portfolio/internship doccument_-17.webp',
            'static/assets/Internship doc portfolio/internship doccument_-18.webp',
            'static/assets/Internship doc portfolio/internship doccument_-19.webp',
            'static/assets/Internship doc portfolio/internship doccument_-20.webp',
            'static/assets/Internship doc portfolio/internship doccument_-21.webp',
            'static/assets/Internship doc portfolio/internship doccument_-22.webp',
            'static/assets/Internship doc portfolio/internship doccument_-23.webp',
            'static/assets/Internship doc portfolio/internship doccument_-24.webp',
            'static/assets/Internship doc portfolio/internship doccument_-25.webp',
            'static/assets/Internship doc portfolio/internship doccument_-26.webp',
            'static/assets/Internship doc portfolio/internship doccument_-27.webp',
            'static/assets/Internship doc portfolio/internship doccument_-28.webp',
            'static/assets/Internship doc portfolio/internship doccument_-29.webp',
            'static/assets/Internship doc portfolio/internship doccument_-30.webp',
            'static/assets/Internship doc portfolio/internship doccument_-31.webp',
            'static/assets/Internship doc portfolio/internship doccument_-32.webp',
            'static/assets/Internship doc portfolio/internship doccument_-33.webp',
            'static/assets/Internship doc portfolio/internship doccument_-34.webp',
            'static/assets/Internship doc portfolio/internship doccument_-35.webp',
            'static/assets/Internship doc portfolio/internship doccument_-36.webp',
            'static/assets/Internship doc portfolio/internship doccument_-37.webp',
            'static/assets/Internship doc portfolio/internship doccument_-38.webp',
            'static/assets/Internship doc portfolio/internship doccument_-39.webp',
            'static/assets/Internship doc portfolio/internship doccument_-40.webp',
        ]
    },
    # Publication Design - 2 projects (will display as 1 row x 2 columns)
    {
        'id': 'pub-1',
        'title': 'Lenses That Listen',
        'category': 'Publication Design',
        'category_slug': 'publication',
        'image': 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800',
        'video': 'assets/projects/project-pub-1.mp4',
        'flip_text': 'Publication Design',
        'description': 'This coffee table book explores the works of Gauri Gill, one of the most acclaimed contemporary photographers and my personal favourite. This project deepened my understanding of conceptual storytelling and print production, allowing me to merge content, context and design into an immersive visual experience.',
        'images': [
            'static/assets/pub1/pub 2.webp',
            'static/assets/pub1/pub 3.webp',
            'static/assets/pub1/pub 4.webp',
            'static/assets/pub1/pub 5.webp',
            'static/assets/pub1/pub 6.webp', 
        ]
    },
    {
        'id': 'pub-2',
        'title': 'Liminal - Margins of The Artist Way',
        'category': 'Publication Design',
        'category_slug': 'publication',
        'image': 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800',
        'video': 'assets/projects/artist-way-zine.mp4',
        'flip_text': 'Experimental Publication Design',
        'description': 'Picked up Julia Cameron\'s The Artist\'s Way last summer for a creative reset. This zine is a compilation of that journey, a walk-through ritual and releases. Check out the project for more context.',
        'images': [
            'static/assets/Artist way zine/1.webp',
            'static/assets/Artist way zine/2.webp',
            'static/assets/Artist way zine/3.webp',
            'static/assets/Artist way zine/4.webp',
            'static/assets/Artist way zine/5.webp',
            'static/assets/Artist way zine/6.webp',
            'static/assets/Artist way zine/7.webp',
            'static/assets/Artist way zine/8.webp',
            'static/assets/Artist way zine/9.webp',
            'static/assets/Artist way zine/10.webp',
            'static/assets/Artist way zine/11.webp',
            'static/assets/Artist way zine/12.webp',
            'static/assets/Artist way zine/13.webp',
            'static/assets/Artist way zine/14.webp',
            'static/assets/Artist way zine/15.mp4',
            'static/assets/Artist way zine/last_video.mp4'
        ]
    },
    
    # Branding & Campaign - 2 projects
    {
        'id': 'brand-1',
        'title': 'Breakvox',
        'category': 'Branding & Campaign',
        'category_slug': 'branding',
        'image': 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800',
        'video': 'assets/Beakvox branding project/b1.mp4',
        'flip_text': 'Brand and Visual Identity',
        'description': 'BreakVox is a vibrant music platform dedicated to spotlight independent artists and niche taste. With bold and expressive identity, BreakVox goes beyond casual streaming, building real and meaningful experiences. ',
        'images': [
            'static/assets/Beakvox branding project/b1.mp4',
            'static/assets/Beakvox branding project/b2.webp',
            'static/assets/Beakvox branding project/b3.webp',
            'static/assets/Beakvox branding project/b4.webp',
            'static/assets/Beakvox branding project/breakvoxprocess.mp4',
            'static/assets/Beakvox branding project/b5.webp',
            'static/assets/Beakvox branding project/b6.webp',
            'static/assets/Beakvox branding project/b7.webp',
            'static/assets/Beakvox branding project/b8.webp',
            'static/assets/Beakvox branding project/b9.webp',
            'static/assets/Beakvox branding project/b10.webp',
            'static/assets/Beakvox branding project/b11.webp',
            'static/assets/Beakvox branding project/b12.webp',
            'static/assets/Beakvox branding project/b13.webp'

        ]
    },
  
    # Ather x Route Zero - Branding & Campaign
    {
        'id': 'route-1',
        'title': 'Ather x Route Zero Collaboration',
        'category': 'Branding & Campaign',
        'category_slug': 'branding',
        'image': 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200',
        'video': 'assets/projects/project-route-1.mp4',
        'flip_text': 'Branding and Campaign Design',
        'description': 'Based on a brief by Ather Energy for the Kyoorius Young Blood Awards, Route Zero is a youth-led riders club built around the philosophy of zero, zero emissions and zero as a circle.This project was developed in collaboration alongside a friend, with equal credit shared for the concept and execution.',
        'images': [
            'static/assets/ather/ather 2.webp',
            'static/assets/ather/ather 3.webp',
            'static/assets/ather/ather 4.webp',
            'static/assets/ather/ather 5.webp',
            'static/assets/ather/ather 6.webp',
            'static/assets/ather/ather 7.webp',
            'static/assets/ather/ather 8.webp',
            'static/assets/ather/ather 9.webp',
            'static/assets/ather/ather 10.webp',

        ]
    },
    
    # 30 Days of Design - Single full-width project
    {
        'id': 'design-1',
        'title': '30 Days of Design',
        'category': '30 Days of Design',
        'category_slug': 'design',
        'image': 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200',
        'video': 'assets/30 days of design/1.mp4',
        'flip_text': 'Graphic Exploration.',
        'description': 'Born purely out of passion, an unrecognised void led me to tell stories beyond any external pressure, simply allowing creativity to flow. While I have grown since this project, I still keep it as an account of that vulnerable expression. The following is just a glimpse, for a closer look, check out my Instagram.',
        'images': [
            'static/assets/30 days of design/1.mp4',
            'static/assets/30 days of design/1.webp',
            'static/assets/30 days of design/2.webp',
            'static/assets/30 days of design/3.webp',
        ]
    },
    {
        'id': 'photoproject',
        'title': 'I have stopped telling lies (mostly to myself)',
        'category': 'Passion Projects',
        'category_slug': 'design',
        'image': 'static/assets/photoproject/photoproject.webp',
        'video': 'assets/projects/photoproject.mp4',
        'flip_text': 'An Analog Photo project',
        'description': 'I have stopped telling lies (mostly to myself) is an analog photo project. It started to develop around my time in chennai. Travelling to a new place and allowing it to feel through you can be one of the deepest portals for transformation I believe. To break the monotony of emotions and memory and to experience them from a fleeting lens is what I intended in these frames to carry..',
        'images': [
            'static/assets/photoproject/photoproject.webp',
            'static/assets/photoproject/photoproject2.webp',
            'static/assets/photoproject/photoproject3.webp',
            'static/assets/photoproject/photoproject4.webp',
            'static/assets/photoproject/photoproject5.webp',
            'static/assets/photoproject/photoproject6.webp',
            'static/assets/photoproject/photoproject7.webp',
            'static/assets/photoproject/photoproject8.webp',
            'static/assets/photoproject/photoproject9.webp',
            'static/assets/photoproject/photoproject10.webp',
            'static/assets/photoproject/photoproject11.webp',
            'static/assets/photoproject/photoproject12.webp',
            'static/assets/photoproject/photoproject13.webp',
            'static/assets/photoproject/photoproject14.webp',
            'static/assets/photoproject/photoproject15.webp',
            'static/assets/photoproject/photoproject16.webp',
            'static/assets/photoproject/photoproject17.webp',
        ]
    },
    
   
]

CATEGORIES = [
    {'name': 'All', 'slug': 'all'},
    {'name': 'Internship Project', 'slug': 'internship-project'},
    {'name': 'Publication Design', 'slug': 'publication'},
    {'name': 'Branding & Campaign', 'slug': 'branding'},
    {'name': 'Passion Projects', 'slug': 'design'},
   
]

GALLERY_VIDEO_POSTERS = {
    'static/assets/Artist way zine/15.mp4': 'static/video-posters/artist-way-15.jpg',
    'static/assets/Artist way zine/last_video.mp4': 'static/video-posters/artist-way-last.jpg',
    'static/assets/Beakvox branding project/b1.mp4': 'static/video-posters/beakvox-b1.jpg',
    'static/assets/Beakvox branding project/breakvoxprocess.mp4': 'static/video-posters/beakvox-process.jpg',
    'static/assets/30 days of design/1.mp4': 'static/assets/30 days of design/1.webp',
}


def projects_with_responsive_images(projects):
    return [
        {
            **project,
            'image_srcset': responsive_srcset(project['image'], 800),
            'gallery_srcsets': [
                responsive_srcset(image, 800) for image in project['images']
            ],
            'gallery_mobile_srcsets': [
                responsive_srcset(image, 800) for image in project['images']
            ],
            'gallery_posters': [
                GALLERY_VIDEO_POSTERS.get(image) for image in project['images']
            ],
        }
        for project in projects
    ]


@app.route('/')
def index():
    """Main page route"""
    return render_template('index.html', categories=CATEGORIES, projects=PROJECTS)

@app.route('/api/projects')
def get_projects():
    """API endpoint to get all projects"""
    return jsonify(projects_with_responsive_images(PROJECTS))

@app.route('/api/projects/<category>')
def get_projects_by_category(category):
    """API endpoint to get projects by category"""
    if category == 'all':
        return jsonify(projects_with_responsive_images(PROJECTS))
    filtered = [p for p in PROJECTS if p['category_slug'] == category]
    return jsonify(projects_with_responsive_images(filtered))

@app.route('/api/contact', methods=['POST'])
def contact():
    """Contact form submission endpoint"""
    try:
        data = request.get_json()
        name = data.get('name')
        email = data.get('email')
        message = data.get('message')
        
        if not all([name, email, message]):
            return jsonify({'error': 'All fields are required'}), 400
        
        # In demo mode, just print to console
        print(f"\n--- New Contact Form Submission ---")
        print(f"Name: {name}")
        print(f"Email: {email}")
        print(f"Message: {message}")
        print(f"-----------------------------------\n")
        
        return jsonify({'success': True, 'message': 'Message sent successfully!'}), 200
            
    except Exception as e:
        print(f"Error: {str(e)}")
        return jsonify({'error': 'Failed to process request'}), 500

@app.route("/health")
def health():
    return "ok", 200

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 10000))
    app.run(host="0.0.0.0", port=port)