document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        // update css variable for the spotlight effect
        card.Style.setProperty('--x', '${e.clientX - rect.left}px');
        card.Style.setProperty('--y', '${e.clientY - rect.top}px');
    })
})