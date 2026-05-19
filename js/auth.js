

// ===== LOGIN.HTML =====
const icons = document.querySelectorAll('.float-icon');

    document.addEventListener('mousemove', function(e){
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;

      icons.forEach((icon, index) => {
        const speed = (index + 1) * 4;

        icon.style.transform = `
          translate(${-x * speed}px, ${-y * speed}px)
          rotate(${x * speed}deg)
        `;
      });
    });

    const themeToggle = document.getElementById('themeToggle');

    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');

      const icon = themeToggle.querySelector('i');

      if(document.body.classList.contains('dark-mode')){
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
      }else{
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
      }
    });


// ===== REGISTER.HTML =====
const icons = document.querySelectorAll('.float-icon');

    document.addEventListener('mousemove', function(e){
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;

      icons.forEach((icon, index) => {
        const speed = (index + 1) * 4;

        icon.style.transform = `
          translate(${-x * speed}px, ${-y * speed}px)
          rotate(${x * speed}deg)
        `;
      });
    });

    const themeToggle = document.getElementById('themeToggle');

    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');

      const icon = themeToggle.querySelector('i');

      if(document.body.classList.contains('dark-mode')){
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
      }else{
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
      }
    });


// ===== RESET_PASSWORD.HTML =====
const icons = document.querySelectorAll('.float-icon');

    document.addEventListener('mousemove', function(e){
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;

      icons.forEach((icon, index) => {
        const speed = (index + 1) * 4;

        icon.style.transform = `
          translate(${-x * speed}px, ${-y * speed}px)
          rotate(${x * speed}deg)
        `;
      });
    });

    const themeToggle = document.getElementById('themeToggle');

    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');

      const icon = themeToggle.querySelector('i');

      if(document.body.classList.contains('dark-mode')){
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
      }else{
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
      }
    });
