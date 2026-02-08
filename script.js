document.addEventListener('DOMContentLoaded', () => {

  const blocks = [
    {
      name: "Identidad y Sacramento",
      questions: [
        {
          title: "El Matrimonio como Don",
          quote: "«Todo lo que Dios ha creado es bueno... El matrimonio es un don del Señor». (cf. #61)",
          text: "¿Seguimos percibiendo a nuestro cónyuge y nuestra unión como un 'regalo' precioso de Dios, o la rutina ha oscurecido esta verdad? ¿Cómo podemos 'cuidar este don divino' hoy?"
        },
        {
          title: "Indisolubilidad como Gracia",
          quote: "«La indisolubilidad... sana y transforma el corazón endurecido». (cf. #62)",
          text: "¿En qué momentos sentimos que fue la Gracia de Dios (y no solo nuestras fuerzas) la que sostuvo nuestra unión? ¿Cómo hemos experimentado que Dios 'sana el corazón' para poder perdonar?"
        },
        {
          title: "Imagen de la Trinidad",
          quote: "«La familia es imagen de Dios, que... es comunión de personas». (cf. #71)",
          text: "¿Qué rasgo del amor de Dios (la comunión, el servicio, el perdón, la alegría) creemos que nuestro matrimonio refleja mejor a nuestros hijos y amigos?"
        },
        {
          title: "Cristo en el Hogar",
          quote: "«Cristo Señor sale al encuentro de los esposos cristianos... y permanece con ellos». (cf. #73)",
          text: "¿Tenemos conciencia real de que Cristo habita en nuestra casa? ¿Cómo cultivamos hoy la oración conjunta para no perder de vista que Él 'permanece con nosotros'?"
        },
        {
          title: "Ministros del Amor",
          quote: "«Los ministros son el varón y la mujer que se casan... consagrados». (cf. #75)",
          text: "¿Me relaciono con mi esposo/a con el respeto de saber que es 'tierra sagrada'? ¿Soy consciente de ser 'ministro' de la gracia de Dios para él/ella?"
        },
        {
          title: "La Mirada a Jesús",
          quote: "«La mirada de la Iglesia se dirige a los esposos... que a su vez dirige su mirada hacia Jesús». (cf #73)",
          text: "Para renovar nuestro 'sí': ¿Qué necesitamos pedirle a Jesús que transforme o renueve en nuestro corazón para amarnos con mayor calidad los próximos años?"
        }
      ]
    },
    {
      name: "Fecundidad y Misión",
      questions: [
        {
          title: "El Desafío Educativo",
          quote: "«El desafío educativo, todavía más arduo y complejo a causa de la realidad cultural actual». (cf. #84)",
          text: "¿Cómo enfrentamos la brecha entre los valores de nuestra familia y los de la sociedad? ¿Sentimos desánimo o nos sentimos llamados a ser guías firmes?"
        },
        {
          title: "Ministros Educativos",
          quote: "«Quienes han recibido el sacramento... se convierten en verdaderos ministros educativos». (cf. #85)",
          text: "¿Hemos delegado demasiado la formación moral y de fe, o asumimos nuestro rol 'insustituible' de ser sus principales educadores?"
        },
        {
          title: "Hijo: Don, no Derecho",
          quote: "«El hijo... no es un derecho sino un don». (cf. #81)",
          text: "¿Cómo hemos vivido la gratuidad de la vida? Si la etapa de crianza pasó, ¿de qué formas nuevas nos llama Dios a ser fecundos y 'padres' hoy?"
        },
        {
          title: "Cultura de Vida",
          quote: "«La familia protege la vida en todas sus etapas y también en su ocaso». (cf. #83)",
          text: "¿Es nuestro hogar un verdadero 'santuario de la vida'? ¿Cómo cuidamos a los miembros más débiles de nuestra familia extendida?"
        },
        {
          title: "Mentalidad Antinatalista",
          quote: "«Se está difundiendo una mentalidad que reduce la generación de la vida a una variable de proyectos individuales». (cf. #82)",
          text: "En un mundo individualista, ¿cómo damos testimonio de que la generosidad y la apertura a la vida traen alegría?"
        },
        {
          title: "Colaboración Escuela-Familia",
          quote: "«La escuela no sustituye a los padres sino que los complementa». (cf. #84)",
          text: "¿Cómo podemos reconstruir la alianza entre familia y otros entornos? ¿Actuamos como protagonistas activos o espectadores pasivos?"
        }
      ]
    },
    {
      name: "Iglesia Doméstica",
      questions: [
        {
          title: "Familia de Familias",
          quote: "«La Iglesia es un bien para la familia, la familia es un bien para la Iglesia». (cf. #87)",
          text: "¿Sentimos que nuestro matrimonio es un 'bien' para la parroquia? ¿Nos implicamos para enriquecer a la comunidad?"
        },
        {
          title: "Acogida y Compasión",
          quote: "«La Iglesia mira con amor a quienes participan en su vida de modo imperfecto». (cf. #78)",
          text: "¿Tenemos una mirada de juicio o de acogida compasiva hacia matrimonios en crisis? ¿Cómo podemos ser 'hospital de campaña'?"
        },
        {
          title: "Semillas del Verbo",
          quote: "«El Evangelio de la familia alimenta también estas semillas que todavía esperan madurar». (cf. #76)",
          text: "¿Sabemos reconocer y valorar lo bueno en familias que no siguen el modelo ideal, o nos aislamos en nuestro 'círculo perfecto'?"
        },
        {
          title: "Luz en la Oscuridad",
          quote: "«Cada familia... puede llegar a ser una luz en la oscuridad del mundo». (cf. #66)",
          text: "¿Nuestro hogar es un refugio abierto donde otros pueden experimentar el 'perfume a familia' de Nazaret?"
        },
        {
          title: "Alegría del Amor",
          quote: "«En este amor celebran sus momentos felices y se apoyan en los episodios difíciles». (cf. #88)",
          text: "¿Qué 'fruto' o alegría concreta de nuestra convivencia madura nos gustaría compartir con parejas jóvenes para darles esperanza?"
        },
        {
          title: "Reciprocidad Vital",
          quote: "«El amor vivido en las familias es una fuerza constante para la vida de la Iglesia». (cf. #87)",
          text: "¿Qué necesitamos nosotros de la Iglesia hoy? Y a la inversa, ¿qué creemos que Dios nos pide entregar hoy a su Iglesia para fortalecerla?"
        }
      ]
    }
  ];

  const randomBtn = document.getElementById('randomBtn');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalContent = document.querySelector('.modal-content');
  const closeModalBtn = document.getElementById('closeModal');
  const reshuffleBtn = document.getElementById('reshuffleBtn');
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle.querySelector('i');

  // UI Elements for Content
  const loadingState = document.getElementById('loadingState');
  const contentState = document.getElementById('contentState');
  const titleText = document.querySelector('#contentState .q-tag');
  const quoteText = document.querySelector('#contentState .quote-text');
  const questionText = document.querySelector('#contentState .question-text');

  // UI Elements for Buttons
  const pills = document.querySelectorAll('.category-pill');

  let isAnimating = false;
  let animationFrameId = null;
  let seenQuestions = new Set(); // Stores key "blockIndex-questionIndex"

  // Theme Toggle Logic
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');

    // Switch icon based on mode
    if (document.body.classList.contains('light-mode')) {
      themeIcon.classList.remove('fa-sun');
      themeIcon.classList.add('fa-moon');
      // Also, light mode usually implies "Presentation Mode" with bright light
    } else {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
    }
  });

  // Open Modal and Spin
  randomBtn.addEventListener('click', () => {
    seenQuestions.clear(); // Reset memory on initial open
    openModal();
    startRoulette();
  });

  reshuffleBtn.addEventListener('click', () => {
    startRoulette();
  });

  closeModalBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    // Close if clicking overlay ONLY (not pills container or modal)
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) closeModal();
  });

  function openModal() {
    modalOverlay.classList.add('active');
    document.body.classList.add('modal-open'); // Helps styling theme btn
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.classList.remove('modal-open');
    isAnimating = false; // Stop animation if running
    if (animationFrameId) clearTimeout(animationFrameId);
  }

  function startRoulette() {
    if (isAnimating) return;
    isAnimating = true;

    // Reset UI: Show loading, hide content, hide actions
    loadingState.style.display = 'flex';
    contentState.style.display = 'none';
    modalContent.classList.remove('ready');
    pills.forEach(pill => pill.classList.remove('highlight'));

    let currentIndex = 0;
    let speed = 100; // Initial speed (ms)
    let loops = 0;
    const maxLoops = 2; // Reduced loops for snappier feel

    // Pick a random winner that hasn't been seen
    const winnerData = getUnseenQuestion();
    const winnerIndex = winnerData.blockIndex;
    const winnerQuestionIndex = winnerData.questionIndex;

    function step() {
      // Un-highlight all
      pills.forEach(p => p.classList.remove('highlight'));

      // Highlight current
      pills[currentIndex].classList.add('highlight');

      // Check if we should stop
      if (loops >= maxLoops && currentIndex === winnerIndex) {
        finishRoulette(winnerIndex, winnerQuestionIndex);
        return;
      }

      // Move to next index
      currentIndex++;
      if (currentIndex >= blocks.length) {
        currentIndex = 0;
        loops++;
      }

      // Slow down logic
      if (loops >= 1) speed += 30;

      animationFrameId = setTimeout(step, speed);
    }

    // kick off
    step();
  }

  function getUnseenQuestion() {
    // Collect all available indices
    const available = [];
    blocks.forEach((block, bIndex) => {
      block.questions.forEach((_, qIndex) => {
        if (!seenQuestions.has(`${bIndex}-${qIndex}`)) {
          available.push({ blockIndex: bIndex, questionIndex: qIndex });
        }
      });
    });

    // If all seen, clear memory and start over (or could just return random)
    if (available.length === 0) {
      seenQuestions.clear();
      return getUnseenQuestion(); // Recurse once
    }

    // Pick random
    const rand = Math.floor(Math.random() * available.length);
    const selection = available[rand];

    // Mark as seen
    seenQuestions.add(`${selection.blockIndex}-${selection.questionIndex}`);

    return selection;
  }

  function finishRoulette(finalIndex, finalQuestionIndex) {
    isAnimating = false;

    // 1. Get Specific Question from the Final Category
    const finalBlock = blocks[finalIndex];
    const randomQ = finalBlock.questions[finalQuestionIndex];

    // 2. Populate Content
    titleText.innerText = randomQ.title || 'Reflexión';
    quoteText.innerText = randomQ.quote;
    questionText.innerText = randomQ.text;

    // 3. Switch State (Placeholder -> Content)
    // Add a small delay for dramatic effect after the button stops
    setTimeout(() => {
      loadingState.style.display = 'none';
      contentState.style.display = 'block';

      // Trigger fade-in content animation via CSS class if needed (already handled by CSS defaults?)
      // We can add a class to trigger CSS animation
      contentState.style.animation = 'none';
      contentState.offsetHeight; /* trigger reflow */
      contentState.style.animation = 'fadeInUp 0.5s ease forwards';

      modalContent.classList.add('ready'); // Show actions buttons
    }, 300);
  }
});
