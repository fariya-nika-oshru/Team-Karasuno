import React from 'react';

const museums = [
    {
        name: 'Musée du Louvre',
        city: 'Paris, France',
        image: 'https://images.unsplash.com/photo-1597923891185-df9372f4167e',
        link: 'https://www.louvre.fr/en/online-tours',
        accent: '#d4af37'
    },
    {
        name: 'The Met',
        city: 'New York, USA',
        image: 'https://images.unsplash.com/photo-1518998053502-53cc83b91b71',
        link: 'https://www.metmuseum.org/art/online-features/met-360-project',
        accent: '#e63946'
    },
    {
        name: 'Van Gogh Museum',
        city: 'Amsterdam, Netherlands',
        image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab',
        link: 'https://artsandculture.google.com/partner/van-gogh-museum',
        accent: '#457b9d'
    },
    {
        name: 'National Gallery of Art',
        city: 'Washington, D.C.',
        image: 'https://images.unsplash.com/photo-1572953109213-3be62398eb95',
        link: 'https://www.nga.gov/online-tours/virtual-tours.html',
        accent: '#1d3557'
    }
];

const GalleryTour = () => {
    return (
        <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom duration-1000">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {museums.map((museum, idx) => (
                    <div
                        key={idx}
                        className="group relative h-64 rounded-3xl overflow-hidden glass-effect border border-white/10 hover:border-white/30 transition-all duration-500 shadow-2xl"
                    >
                        <img
                            src={museum.image}
                            alt={museum.name}
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6 flex flex-col justify-end">
                            <div className="space-y-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <p className="text-[10px] text-white/50 uppercase tracking-[0.2em]">{museum.city}</p>
                                <h3 className="text-2xl font-black text-white">{museum.name}</h3>
                                <div className="pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <a
                                        href={museum.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-sm btn-outline rounded-full text-white border-white/30 hover:bg-white hover:text-black gap-2"
                                    >
                                        Start Virtual Tour
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <p className="text-center text-white/30 text-xs italic">Powered by Google Arts & Culture Interactive Modules</p>
        </div>
    );
};

export default GalleryTour;
