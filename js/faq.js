// Bootstrap FAQ functionality
document.addEventListener('DOMContentLoaded', function() {
  // Get all FAQ items
  const faqItems = document.querySelectorAll('.faq_item');
  
  // Add click event listener to each FAQ item
  faqItems.forEach((item, index) => {
    const question = item.querySelector('.faq_quest');
    const description = item.querySelector('.faq_description');
    const descText = item.querySelector('.faq_desc');
    const arrow = item.querySelector('.dropdown_arrow');
    
    // Add Bootstrap classes for styling
    item.classList.add('mb-3');
    question.classList.add('d-flex', 'justify-content-between', 'align-items-center', 'p-3', 'rounded');
    question.style.backgroundColor = '#f8f9fa';
    question.style.cursor = 'pointer';
    
    // Set unique ID for each FAQ item
    const itemId = `faq-item-${index}`;
    item.id = itemId;
    
    // Add click event
    question.addEventListener('click', function() {
      const isOpen = description.style.display === 'block';
      
      // Close all FAQs
      faqItems.forEach(i => {
        const d = i.querySelector('.faq_description');
        const t = i.querySelector('.faq_desc');
        const a = i.querySelector('.dropdown_arrow');
        
        d.style.display = 'none';
        d.style.height = '0px';
        t.style.opacity = '0';
        a.style.transform = 'rotate(0deg)';
      });
      
      // Open this FAQ if it was closed
      if (!isOpen) {
        description.style.display = 'block';
        description.style.padding = '15px';
        description.style.backgroundColor = '#ffffff';
        description.style.borderRadius = '0 0 8px 8px';
        description.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
        
        setTimeout(() => {
          description.style.height = (descText.scrollHeight + 30) + 'px';
          descText.style.opacity = '1';
          arrow.style.transform = 'rotate(180deg)';
        }, 10);
      }
    });
  });
});
