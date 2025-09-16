// Import Spectrum Web Components
import '@spectrum-web-components/theme/sp-theme.js';
import '@spectrum-web-components/accordion/sp-accordion.js';
import '@spectrum-web-components/accordion/sp-accordion-item.js';
import '@spectrum-web-components/button/sp-button.js';
import '@spectrum-web-components/link/sp-link.js';

// Adobe Express Plans - Spectrum Accordion Functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('Adobe Express Plans accordion initializing...');
    
    // Get the accordion and accordion items
    const accordion = document.querySelector('sp-accordion');
    const accordionItems = document.querySelectorAll('sp-accordion-item');
    
    // Custom logic to ensure only one item is open at a time (like the screenshot)
    accordionItems.forEach(item => {
        item.addEventListener('sp-accordion-item-toggle', function(event) {
            // If this item is being opened, close all others
            if (event.target.open) {
                accordionItems.forEach(otherItem => {
                    if (otherItem !== event.target && otherItem.open) {
                        otherItem.open = false;
                    }
                });
            }
        });
    });
    
    // Add click handlers for CTA buttons
    const ctaButtons = document.querySelectorAll('sp-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Get the plan type from the parent accordion item
            const accordionItem = this.closest('sp-accordion-item');
            const planType = accordionItem ? accordionItem.getAttribute('data-plan') : 'unknown';
            
            console.log(`${this.textContent.trim()} clicked for plan: ${planType}`);
            
            // Add visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // You can add actual plan selection functionality here
            // For example, redirect to signup or open a modal
            if (this.textContent.includes('Compare')) {
                console.log('Opening plan comparison...');
            } else if (planType !== 'unknown') {
                console.log(`Redirecting to signup for ${planType} plan...`);
            }
        });
    });
    
    // Add click handlers for links
    const links = document.querySelectorAll('sp-link');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            console.log(`${this.textContent} link clicked`);
            // You can add actual link functionality here
        });
    });
    
    // Add hover effects for better interactivity
    accordionItems.forEach(item => {
        let hoverTimeout;
        
        item.addEventListener('mouseenter', function() {
            if (!this.open) {
                clearTimeout(hoverTimeout);
                this.style.transform = 'translateY(-2px)';
                this.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            if (!this.open) {
                hoverTimeout = setTimeout(() => {
                    this.style.transform = 'translateY(0)';
                    this.style.boxShadow = 'none';
                }, 100);
            }
        });
    });
    
    // Ensure the Free plan starts open (like in the screenshot)
    const freeItem = document.querySelector('sp-accordion-item[data-plan="free"]');
    if (freeItem && !freeItem.open) {
        freeItem.open = true;
    }
    
    console.log('Adobe Express Plans accordion initialized successfully');
});

// Export for potential module usage
export default {
    init: function() {
        console.log('Adobe Express Plans Spectrum accordion module loaded');
    },
    
    // Helper function to get current selection
    getCurrentPlan: function() {
        const openItem = document.querySelector('sp-accordion-item[open]');
        return openItem ? openItem.getAttribute('data-plan') : null;
    },
    
    // Helper function to open a specific plan
    openPlan: function(planType) {
        const targetItem = document.querySelector(`sp-accordion-item[data-plan="${planType}"]`);
        if (targetItem) {
            // Close all items first
            document.querySelectorAll('sp-accordion-item[open]').forEach(item => {
                item.open = false;
            });
            // Open the target item
            targetItem.open = true;
        }
    }
};
