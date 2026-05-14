export type Lang = "en" | "fr";

const translations = {
  en: {
    nav: {
      services: "Services",
      printGifts: "Print & Gifts",
      events: "Events",
      contact: "Contact",
      bookNow: "Book Now",
      bookSession: "Book a Session",
    },
    hero: {
      eyebrow: "Since 2010 · Paris, France",
      subtitle: "Video & Photo Studio",
      tagline: '"Our Works For Your Eyes"',
      bookBtn: "Book a Session",
      exploreBtn: "Explore Services",
      scrollText: "Scroll to explore",
    },
    stats: [
      { value: "4K", label: "Ultra HD", suffix: "" },
      { value: "3D", label: "Video", suffix: "" },
      { value: 500, label: "Events Covered", suffix: "+" },
      { value: 15, label: "Years of Excellence", suffix: "+" },
      { value: "∞", label: "Memories Made", suffix: "" },
    ],
    services: {
      eyebrow: "What We Offer",
      title: "Studio",
      titleItalic: "Services",
      items: [
        {
          num: "01",
          name: "Photography",
          description:
            "From intimate portraits to grand events, our photography captures emotion with cinematic precision. Studio lighting, outdoor sessions, and documentary coverage.",
          tags: ["Portraits", "Events", "Documentary"],
        },
        {
          num: "02",
          name: "Videography",
          description:
            "4K UHD production for weddings, ceremonies, and cultural events. Professional editing, colour grading, and delivery on Blu-ray or HD DVD.",
          tags: ["4K UHD", "Weddings", "Blu-ray"],
        },
        {
          num: "03",
          name: "Digital Imaging",
          description:
            "Professional Photoshop retouching, colour grading, background replacement, photo restoration, and digital enhancement for all your images.",
          tags: ["Retouching", "Restoration", "Colour Grading"],
        },
        {
          num: "04",
          name: "Digital Printing",
          description:
            "Large-format, high-resolution printing on canvas, photo paper, and fine-art materials. Vivid colours with archival quality for lasting prints.",
          tags: ["Large Format", "Canvas", "Photo Paper"],
        },
        {
          num: "05",
          name: "Xerox & Photocopying",
          description:
            "Professional-grade colour and black-&-white photocopying. High-volume bulk orders, document copying, scanning, and binding services.",
          tags: ["Colour Copy", "B&W", "Bulk Orders"],
        },
        {
          num: "06",
          name: "Photo Gifts",
          description:
            "Turn your favourite memories into personalised keepsakes. Mugs, T-shirts, canvas prints, keychains, magnets — custom gifts for every occasion.",
          tags: ["Mugs", "T-Shirts", "Canvas", "Keychains"],
        },
      ],
    },
    highlight: {
      eyebrow: "Why Choose Us",
      title: "THE",
      titleName: "Arunthy",
      titleEnd: "EXPERIENCE",
      description:
        "Since 2010, we've been serving the Parisian community with a passion for capturing life's most meaningful moments. Our studio combines state-of-the-art technology with a warm, welcoming atmosphere.",
      usps: [
        "Professional studio lighting & equipment",
        "Instant digital delivery to your device",
        "Same-day prints available on request",
        "Bilingual staff — Tamil · French · English",
        "Walk-in welcome, no appointment needed",
      ],
      badge: "Professional Grade",
      address: "18 Rue Demarquay, 75010 Paris",
      addressSub: "Near Gare du Nord · La Chapelle (RER M)",
    },
    merchandise: {
      eyebrow: "Personalised Gifts",
      title: "Photo",
      titleItalic: "Gifts",
      description:
        "Turn your favourite photographs into unique, personalised keepsakes and gifts. Perfect for birthdays, weddings, and every milestone.",
      items: [
        {
          emoji: "☕",
          name: "Mugs & Cups",
          description:
            "Start every morning with a memory. Custom photo mugs in ceramic and travel styles, dishwasher safe.",
          highlight: "From €9.90",
        },
        {
          emoji: "👕",
          name: "T-Shirts",
          description:
            "Wear your favourite moments. High-quality fabric with vibrant dye-sublimation printing that lasts.",
          highlight: "From €14.90",
        },
        {
          emoji: "🖼️",
          name: "Canvas Prints",
          description:
            "Gallery-quality canvas stretches up to 100×150cm. Ready to hang with a sturdy wooden frame.",
          highlight: "From €24.90",
        },
        {
          emoji: "🔑",
          name: "Keychains & More",
          description:
            "Pocket-sized memories — keychains, fridge magnets, phone cases, and photo buttons for every occasion.",
          highlight: "From €4.90",
        },
      ],
    },
    events: {
      eyebrow: "Occasions We Cover",
      title: "Special",
      titleItalic: "Events",
      bookNow: "Book Now",
      items: [
        {
          title: "Weddings",
          subtitle: "Your perfect day, forever preserved",
          emoji: "💍",
        },
        {
          title: "Birthday Parties",
          subtitle: "Every year is worth celebrating",
          emoji: "🎂",
        },
        {
          title: "Religious Ceremonies",
          subtitle: "Sacred moments, beautifully documented",
          emoji: "🕯️",
        },
        {
          title: "Graduations",
          subtitle: "Milestone achievements, captured forever",
          emoji: "🎓",
        },
        {
          title: "Engagements",
          subtitle: "The beginning of your forever story",
          emoji: "💌",
        },
      ],
    },
    tech: {
      label: "Technology",
      title: "Professional Grade",
      titleAccent: "Equipment",
    },
    contact: {
      eyebrow: "Get in Touch",
      title: "Visit",
      titleItalic: "the Studio",
      address: "Address",
      phone: "Phone",
      mobile: "Mobile",
      email: "Email",
      website: "Website",
      addressSub: "Near Gare du Nord · La Chapelle (RER M)",
      phoneSub: "Main studio line",
      mobileSub: "WhatsApp available",
      emailSub: "We reply within 24 hours",
      websiteSub: "Visit our online portfolio",
      hoursTitle: "Opening Hours",
      hours: [
        { day: "Monday – Friday", time: "09:00 – 19:00", open: true },
        { day: "Saturday", time: "09:00 – 17:00", open: true },
        { day: "Sunday", time: "By appointment", open: false },
      ],
      mapsBtn: "Open in Google Maps",
    },
    footer: {
      description:
        "A professional photo and video studio in the heart of Paris, capturing your most precious moments since 2010. Located near Gare du Nord.",
      tagline: '"Our Works For Your Eyes"',
      servicesTitle: "Services",
      giftsTitle: "Gifts & Print",
      eventsTitle: "Events",
      bookLabel: "Book a session",
      copyright: "Arunthy Video & Photo Studio. All rights reserved.",
      services: [
        "Photography",
        "Videography",
        "Digital Imaging",
        "Digital Printing",
        "Xerox & Photocopying",
      ],
      gifts: [
        "Photo Mugs",
        "Custom T-Shirts",
        "Canvas Prints",
        "Keychains & Magnets",
        "Photo Buttons",
      ],
      events: [
        "Weddings",
        "Birthday Parties",
        "Religious Ceremonies",
        "Graduations",
        "Engagements",
      ],
    },
  },

  fr: {
    nav: {
      services: "Services",
      printGifts: "Impression & Cadeaux",
      events: "Événements",
      contact: "Contact",
      bookNow: "Réserver",
      bookSession: "Réserver une Session",
    },
    hero: {
      eyebrow: "Depuis 2010 · Paris, France",
      subtitle: "Studio Vidéo & Photo",
      tagline: '"Nos Œuvres Pour Vos Yeux"',
      bookBtn: "Réserver une Session",
      exploreBtn: "Explorer les Services",
      scrollText: "Défiler pour explorer",
    },
    stats: [
      { value: "4K", label: "Ultra HD", suffix: "" },
      { value: "3D", label: "Vidéo", suffix: "" },
      { value: 500, label: "Événements Couverts", suffix: "+" },
      { value: 15, label: "Années d'Excellence", suffix: "+" },
      { value: "∞", label: "Souvenirs Créés", suffix: "" },
    ],
    services: {
      eyebrow: "Ce Que Nous Offrons",
      title: "Services",
      titleItalic: "Studio",
      items: [
        {
          num: "01",
          name: "Photographie",
          description:
            "De portraits intimes aux grands événements, notre photographie capture les émotions avec une précision cinématographique. Éclairage studio, sessions en extérieur et couverture documentaire.",
          tags: ["Portraits", "Événements", "Documentaire"],
        },
        {
          num: "02",
          name: "Vidéographie",
          description:
            "Production 4K UHD pour mariages, cérémonies et événements culturels. Montage professionnel, étalonnage des couleurs et livraison sur Blu-ray ou HD DVD.",
          tags: ["4K UHD", "Mariages", "Blu-ray"],
        },
        {
          num: "03",
          name: "Imagerie Numérique",
          description:
            "Retouche Photoshop professionnelle, étalonnage des couleurs, remplacement d'arrière-plan, restauration de photos et amélioration numérique de toutes vos images.",
          tags: ["Retouche", "Restauration", "Étalonnage"],
        },
        {
          num: "04",
          name: "Impression Numérique",
          description:
            "Impression grand format haute résolution sur toile, papier photo et matériaux beaux-arts. Couleurs vives de qualité archivistique pour des impressions durables.",
          tags: ["Grand Format", "Toile", "Papier Photo"],
        },
        {
          num: "05",
          name: "Xerox & Photocopie",
          description:
            "Photocopie couleur et noir & blanc de qualité professionnelle. Commandes en volume, copie de documents, numérisation et services de reliure.",
          tags: ["Copie Couleur", "N&B", "Commandes en Gros"],
        },
        {
          num: "06",
          name: "Cadeaux Photo",
          description:
            "Transformez vos souvenirs préférés en objets personnalisés. Mugs, T-shirts, toiles, porte-clés, magnets — cadeaux sur mesure pour chaque occasion.",
          tags: ["Mugs", "T-Shirts", "Toile", "Porte-clés"],
        },
      ],
    },
    highlight: {
      eyebrow: "Pourquoi Nous Choisir",
      title: "L'",
      titleName: "Arunthy",
      titleEnd: "EXPÉRIENCE",
      description:
        "Depuis 2010, nous servons la communauté parisienne avec passion pour capturer les moments les plus précieux de la vie. Notre studio allie technologie de pointe et atmosphère chaleureuse.",
      usps: [
        "Éclairage et équipement de studio professionnel",
        "Livraison numérique instantanée sur votre appareil",
        "Impressions le jour même sur demande",
        "Personnel multilingue — Tamoul · Français · Anglais",
        "Entrée libre, sans rendez-vous nécessaire",
      ],
      badge: "Qualité Professionnelle",
      address: "18 Rue Demarquay, 75010 Paris",
      addressSub: "Près de la Gare du Nord · La Chapelle (RER M)",
    },
    merchandise: {
      eyebrow: "Cadeaux Personnalisés",
      title: "Cadeaux",
      titleItalic: "Photo",
      description:
        "Transformez vos photographies préférées en souvenirs et cadeaux uniques et personnalisés. Parfaits pour les anniversaires, mariages et chaque étape importante.",
      items: [
        {
          emoji: "☕",
          name: "Tasses & Mugs",
          description:
            "Commencez chaque matin avec un souvenir. Mugs photo personnalisés en céramique et de voyage, lavables en lave-vaisselle.",
          highlight: "À partir de €9.90",
        },
        {
          emoji: "👕",
          name: "T-Shirts",
          description:
            "Portez vos moments préférés. Tissu de haute qualité avec impression par sublimation vibrante et durable.",
          highlight: "À partir de €14.90",
        },
        {
          emoji: "🖼️",
          name: "Impressions sur Toile",
          description:
            "Toiles de qualité galerie jusqu'à 100×150cm. Prêtes à accrocher avec un cadre en bois solide.",
          highlight: "À partir de €24.90",
        },
        {
          emoji: "🔑",
          name: "Porte-clés & Plus",
          description:
            "Souvenirs de poche — porte-clés, magnets, coques de téléphone et badges photo pour chaque occasion.",
          highlight: "À partir de €4.90",
        },
      ],
    },
    events: {
      eyebrow: "Occasions que Nous Couvrons",
      title: "Événements",
      titleItalic: "Spéciaux",
      bookNow: "Réserver",
      items: [
        {
          title: "Mariages",
          subtitle: "Votre jour parfait, préservé pour toujours",
          emoji: "💍",
        },
        {
          title: "Anniversaires",
          subtitle: "Chaque année mérite d'être célébrée",
          emoji: "🎂",
        },
        {
          title: "Cérémonies Religieuses",
          subtitle: "Des moments sacrés, magnifiquement documentés",
          emoji: "🕯️",
        },
        {
          title: "Remises de Diplômes",
          subtitle: "Des réussites importantes, capturées pour toujours",
          emoji: "🎓",
        },
        {
          title: "Fiançailles",
          subtitle: "Le début de votre histoire éternelle",
          emoji: "💌",
        },
      ],
    },
    tech: {
      label: "Technologie",
      title: "Équipement de",
      titleAccent: "Qualité Pro",
    },
    contact: {
      eyebrow: "Nous Contacter",
      title: "Visitez",
      titleItalic: "le Studio",
      address: "Adresse",
      phone: "Téléphone",
      mobile: "Mobile",
      email: "Email",
      website: "Site Web",
      addressSub: "Près de la Gare du Nord · La Chapelle (RER M)",
      phoneSub: "Ligne principale du studio",
      mobileSub: "WhatsApp disponible",
      emailSub: "Nous répondons sous 24 heures",
      websiteSub: "Visitez notre portfolio en ligne",
      hoursTitle: "Horaires d'Ouverture",
      hours: [
        { day: "Lundi – Vendredi", time: "09:00 – 19:00", open: true },
        { day: "Samedi", time: "09:00 – 17:00", open: true },
        { day: "Dimanche", time: "Sur rendez-vous", open: false },
      ],
      mapsBtn: "Ouvrir dans Google Maps",
    },
    footer: {
      description:
        "Un studio photo et vidéo professionnel au cœur de Paris, capturant vos moments les plus précieux depuis 2010. Situé près de la Gare du Nord.",
      tagline: '"Nos Œuvres Pour Vos Yeux"',
      servicesTitle: "Services",
      giftsTitle: "Impression & Cadeaux",
      eventsTitle: "Événements",
      bookLabel: "Réserver une session",
      copyright: "Arunthy Vidéo & Photo Studio. Tous droits réservés.",
      services: [
        "Photographie",
        "Vidéographie",
        "Imagerie Numérique",
        "Impression Numérique",
        "Xerox & Photocopie",
      ],
      gifts: [
        "Mugs Photo",
        "T-Shirts Personnalisés",
        "Impressions sur Toile",
        "Porte-clés & Magnets",
        "Badges Photo",
      ],
      events: [
        "Mariages",
        "Anniversaires",
        "Cérémonies Religieuses",
        "Remises de Diplômes",
        "Fiançailles",
      ],
    },
  },
};

export default translations;
export type Translations = typeof translations.en;
