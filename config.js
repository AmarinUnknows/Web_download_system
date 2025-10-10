// Configuration file for easy customization
const siteConfig = {
    // Site Information
    siteName: "Portfolio",
    siteDescription: "",
    
    // Contact Information
    contact: {
        email: "contact@portfolio.com",
        phone: "+66 12 345 6789",
        address: "Bangkok, Thailand",
        social: {
            github: "#",
            linkedin: "#",
            twitter: "#",
            facebook: "#"
        }
    },
    
    // Statistics (displayed in About section)
    stats: {
        projects: 50,
        users: 1000,
        experience: 5
    },
    
    // Skills/Technologies
    skills: [
        { icon: "fab fa-python", name: "Python" },
        { icon: "fab fa-js-square", name: "JavaScript" },
        { icon: "fab fa-react", name: "React" },
        { icon: "fas fa-database", name: "Database" }
    ],
    
    // Sample Projects for Gallery
    projects: [
        {
            id: 1,
            title: "Task Manager Pro",
            description: "แอปพลิเคชันจัดการงานที่ครบครัน",
            image: "https://via.placeholder.com/300x200/1a1a1a/ffffff?text=Project+1",
            largeImage: "https://via.placeholder.com/600x400/1a1a1a/ffffff?text=Project+1",
            technologies: ["Python", "Tkinter", "SQLite"],
            category: "desktop"
        },
        {
            id: 2,
            title: "Puzzle Game",
            description: "เกมส์ปริศนาที่สนุกและท้าทาย",
            image: "https://via.placeholder.com/300x200/1a1a1a/ffffff?text=Project+2",
            largeImage: "https://via.placeholder.com/600x400/1a1a1a/ffffff?text=Project+2",
            technologies: ["JavaScript", "HTML5", "CSS3"],
            category: "web"
        },
        {
            id: 3,
            title: "Data Analyzer",
            description: "เครื่องมือวิเคราะห์ข้อมูลขั้นสูง",
            image: "https://via.placeholder.com/300x200/1a1a1a/ffffff?text=Project+3",
            largeImage: "https://via.placeholder.com/600x400/1a1a1a/ffffff?text=Project+3",
            technologies: ["Python", "Pandas", "Matplotlib"],
            category: "data"
        },
        {
            id: 4,
            title: "Mobile App",
            description: "แอปมือถือที่ใช้งานง่าย",
            image: "https://via.placeholder.com/300x200/1a1a1a/ffffff?text=Project+4",
            largeImage: "https://via.placeholder.com/600x400/1a1a1a/ffffff?text=Project+4",
            technologies: ["React Native", "Firebase"],
            category: "mobile"
        }
    ],
    
    // Sample Videos
    videos: [
        {
            id: 1,
            title: "Demo โปรแกรม 1",
            description: "การใช้งานระบบจัดการข้อมูล",
            thumbnail: "https://via.placeholder.com/400x225/1a1a1a/ffffff?text=Video+Demo+1",
            videoUrl: "#" // Replace with actual video URL
        },
        {
            id: 2,
            title: "Demo โปรแกรม 2",
            description: "การใช้งานแอปพลิเคชันมือถือ",
            thumbnail: "https://via.placeholder.com/400x225/1a1a1a/ffffff?text=Video+Demo+2",
            videoUrl: "#" // Replace with actual video URL
        }
    ],
    
    // Downloadable Programs
    downloads: [
        {
            id: 1,
            name: "Task Manager Pro",
            description: "แอปพลิเคชันจัดการงานที่ครบ���รัน",
            icon: "fas fa-tasks",
            version: "v2.1.0",
            size: "15.2 MB",
            downloadCount: 1234,
            fileName: "task-manager-pro.exe",
            downloadUrl: "#", // Replace with actual download URL
            features: [
                "จัดการงานได้หลายโปรเจค",
                "ตั้งเวลาแจ้งเตือน",
                "รายงานความคืบหน้า",
                "ส่งออกข้อมูล Excel"
            ]
        },
        {
            id: 2,
            name: "Puzzle Game",
            description: "เกมส์ปริศนาที่สนุกและท้าทาย",
            icon: "fas fa-gamepad",
            version: "v1.5.3",
            size: "8.7 MB",
            downloadCount: 2567,
            fileName: "puzzle-game.exe",
            downloadUrl: "#", // Replace with actual download URL
            features: [
                "หลายระดับความยาก",
                "ระบบคะแนน",
                "เซฟเกมส์อัตโนมัติ",
                "เสียงประกอบ"
            ]
        },
        {
            id: 3,
            name: "Data Analyzer",
            description: "เครื่องมือวิเคราะห์ข้อมูลขั้นสูง",
            icon: "fas fa-chart-bar",
            version: "v3.0.1",
            size: "25.4 MB",
            downloadCount: 892,
            fileName: "data-analyzer.exe",
            downloadUrl: "#", // Replace with actual download URL
            features: [
                "อ่านไฟล์ CSV, Excel",
                "สร้างกราฟและชาร์ต",
                "วิเคราะห์สถิติ",
                "ส่งออกรายงาน PDF"
            ]
        }
    ],
    
    // Theme Colors (CSS Custom Properties)
    theme: {
        primaryColor: "#6366f1",
        secondaryColor: "#8b5cf6",
        accentColor: "#06b6d4",
        bgPrimary: "#0a0a0a",
        bgSecondary: "#1a1a1a",
        bgTertiary: "#2a2a2a",
        textPrimary: "#ffffff",
        textSecondary: "#a1a1aa",
        textMuted: "#71717a",
        borderColor: "#374151"
    },
    
    // Animation Settings
    animations: {
        enabled: true,
        duration: {
            fast: 200,
            normal: 300,
            slow: 600
        },
        easing: "ease-in-out"
    },
    
    // Features Toggle
    features: {
        notifications: true,
        smoothScrolling: true,
        parallaxEffect: true,
        typingAnimation: true,
        loadingScreen: true,
        rippleEffect: true
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = siteConfig;
}
