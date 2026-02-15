document.addEventListener('DOMContentLoaded', () => {
    // Reveal animations on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe sections and cards
    document.querySelectorAll('section, .skill-card, .project-card').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Project Modal Logic
    const projectData = {
        superstore: {
            title: "Global Superstore End-to-End Analysis",
            content: `
                <p>A comprehensive data project covering the entire analytical lifecycle:</p>
                <ul>
                    <li><strong>Data Cleaning (Python):</strong> Cleaned 50k+ rows of retail data using Pandas, handling nulls and standardizing formats.</li>
                    <li><strong>SQL Analysis:</strong> Developed complex queries to identify top-selling products and regional performance trends.</li>
                    <li><strong>Power BI:</strong> Designed an interactive dashboard with drill-down capabilities and key business metrics.</li>
                    <li><strong>Findings:</strong> Discovered that the Technology category drove 40% of profit in the Western region.</li>
                </ul>
                <p><em>Check the "End to end PJ" folder on the desktop for source files.</em></p>
            `
        },
        dashboard: {
            title: "Sales Performance Dashboard",
            content: `
                <p>High-fidelity Power BI reporting solution for sales management:</p>
                <ul>
                    <li><strong>DAX Measures:</strong> Implemented complex logic for Year-over-Year growth and Forecast projections.</li>
                    <li><strong>Dynamic Filtering:</strong> Allowed users to slice data by region, category, and date range.</li>
                    <li><strong>UI/UX:</strong> Glassmorphism design for a modern, sleek professional look.</li>
                </ul>
            `
        },
        inventory: {
            title: "Inventory Management System",
            content: `
                <p>Full-scale SQL Server database project:</p>
                <ul>
                    <li><strong>Schema Design:</strong> Created a normalized database structure to reduce redundancy.</li>
                    <li><strong>Reporting:</strong> Automated low-stock alerts and turnover rate reports.</li>
                    <li><strong>Optimization:</strong> Structured indices for 30% faster query execution.</li>
                </ul>
            `
        },
        scraper: {
            title: "Automated Web Data Scraper",
            content: `
                <p>Efficient Python-based data gathering tool:</p>
                <ul>
                    <li><strong>Automation:</strong> Scheduled daily scrapes of market prices using BeautifulSoup.</li>
                    <li><strong>Data Integration:</strong> Automatically exports results to a structured CSV for immediate analysis.</li>
                    <li><strong>Robustness:</strong> Implemented error handling and retries for unstable network conditions.</li>
                </ul>
            `
        }
    };

    const modal = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body');
    const closeBtn = document.querySelector('.close-modal');

    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = card.getAttribute('data-project');
            const data = projectData[id];
            if (data) {
                modalBody.innerHTML = `<h2>${data.title}</h2>${data.content}`;
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden'; // Stop scrolling
            }
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Simple interaction for contact items
    document.querySelectorAll('.contact-item').forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'scale(1.05)';
        });
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'scale(1)';
        });
    });
});
