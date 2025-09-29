const mobileToggle = document.getElementById("mobile-toggle");
        const mobileMenu = document.getElementById("mobile-menu");
        const header = document.getElementById("main-header");
      
        // Toggle mobile menu
        mobileToggle.addEventListener("click", () => {
          mobileMenu.classList.toggle("hidden");
      
          // Toggle icon
          const icon = mobileToggle.querySelector("i");
          icon.classList.toggle("fa-bars");
          icon.classList.toggle("fa-xmark");
      
          // Update aria-expanded
          const expanded = mobileToggle.getAttribute("aria-expanded") === "true" || false;
          mobileToggle.setAttribute("aria-expanded", !expanded);
        });
      
        // Close mobile menu when a link is clicked
        document.querySelectorAll("#mobile-menu a").forEach(link => {
          link.addEventListener("click", () => {
            mobileMenu.classList.add("hidden");
            const icon = mobileToggle.querySelector("i");
            icon.classList.add("fa-bars");
            icon.classList.remove("fa-xmark");
            mobileToggle.setAttribute("aria-expanded", false);
          });
        });
      
        // Change header background on scroll
        window.addEventListener("scroll", () => {
          if (window.scrollY > 50) {
            header.classList.add("bg-slate-900/90", "backdrop-blur-md");
          } else {
            header.classList.remove("bg-slate-900/90", "backdrop-blur-md");
          }
        });

        // slider code 
        document.querySelectorAll('#scrollingText h1').forEach(h1 => {
            h1.addEventListener('mouseenter', function() {
                // Pause animation when hovering any h1
                document.getElementById('scrollingText').style.animationPlayState = 'paused';
                
                // Change color of only this h1
                this.style.color = '#ef4444';
            });
            
            h1.addEventListener('mouseleave', function() {
                // Resume animation when leaving h1
                document.getElementById('scrollingText').style.animationPlayState = 'running';
                
                // Reset color of this h1
                this.style.color = '';
            });
        });

        //right slide code 
        document.querySelectorAll('.symposium-text-item').forEach(item => {
            item.addEventListener('mouseenter', function() {
                // Pause animation when hovering any text item
                document.getElementById('symposiumScrollingText').style.animationPlayState = 'paused';
                
                // Change color of only this item
                this.style.color = '#00ffff';
            });
            
            item.addEventListener('mouseleave', function() {
                // Resume animation when leaving item
                document.getElementById('symposiumScrollingText').style.animationPlayState = 'running';
                
                // Reset color of this item
                this.style.color = '';
            });
        });

        //event card details rules  start
        document.addEventListener('DOMContentLoaded', function() {
            const filterButtons = document.querySelectorAll('.event-filter-btn');
            const eventCards = document.querySelectorAll('.event-card');
            const rulesButtons = document.querySelectorAll('.rules-btn');
            const modal = document.getElementById('rulesModal');
            const closeBtn = document.querySelector('.close-btn');
            
            // Event data for the modal - Updated with PDF content
            const eventData = {
                'brain-dribble': {
                    title: 'Brain Dribble (Quiz)',
                    timings: {
                        registration: '9:00 AM - 9:30 AM',
                        start: '11:30 AM',
                        end: '12:00 PM',
                        prize: '3.00 PM - 4.00 PM'
                    },
                    rules: [
                        'Team of 2 members (max)',
                        'Each Round will be 10mins ',
                        'Round 1 (Prelims): 15 questions - 15 marks',
                        'Round 2 (Semifinals): 15 questions - 15 marks',
                        'Round 3 (Finals): 15 questions - 15 marks',
                        'Total Marks: 45',
                        'All questions related to IT, AI, computer science basics, and current technology trends',
                        'Each correct answer carries 1 mark',
                        'No negative marking for wrong answers',
                        'Use of mobiles, smartwatches, or the internet is strictly prohibited',
                        'Teams must submit answers within the time limit',
                        'Final winners decided based on total score across all 3 rounds',
                        'Tie-breaker questions in case of a tie',
                        'Decision of the quiz master/judges is final and binding'
                    ]
                },
                'code-nexus': {
                    title: 'Code Nexus (Python Debugging)',
                    timings: {
                        registration: '9:00 AM - 9.30 AM',
                        start: '11:30 AM',
                        end: '12:00 PM',
                        prize: '3:00 PM - 4:00 PM'
                    },
                    rules: [
                        'Team of 1-2 members',
                        '30 minutes time limit',
                        'Participants will be given Python code snippets with bugs/errors',
                        'Task is to identify, debug, and correct the code',
                        'Python only - lab computers provided',
                        'Internet usage not allowed (except documentation if permitted)',
                        'Each problem carries equal marks',
                        'Only correct and working solutions get full marks',
                        'Partial debugging may get partial marks at judge\'s discretion',
                        'Copying from others or plagiarism leads to disqualification',
                        'Judges\' decision is final and binding',
                        ' Judging Criteria:',
                        '  - Correctness & Functionality: 50%',
                        '  - Efficiency & Optimization: 20%',
                        '  - Time Management: 20%',
                        '  - Code Readability & Style: 10%'
                    ]
                },
                'graphic-blitz': {
                    title: 'Graphic Blitz (Poster Creation)',
                    timings: {
                        registration: '9:00 AM - 9:30 AM',
                        start: '12:00 PM',
                        end: '12:30 PM',
                        prize: '3:00 PM - 4:00 PM'
                    },
                    rules: [
                        'Team of 1-2 members',
                        '30 minutes time limit',
                        'Theme/Topic will be given on the spot',
                        'Design a digital poster relevant to the theme',
                        'Allowed tools: Canva, Photoshop, Illustrator, Figma, CorelDraw, or similar Software',
                        'Use of pre-made templates or previously saved works is not allowed',
                        'Posters must be original, creative, and relevant to the given theme',
                        'Offensive, plagiarized, or irrelevant content leads to disqualification',
                        'Each team can submit only one poster',
                        'AI-generated elements allowed but should not fully replace team\'s creativity',
                        'Judges\' decision is final and binding',
                        'Judging Criteria:',
                        '  - Creativity & Innovation: 30%',
                        '  - Relevance to Theme: 30%',
                        '  - Design & Visual Appeal: 20%',
                        '  - Clarity of Message: 10%',
                        '  - Time Management: 10%'
                    ]
                },
                'webaura': {
                    title: 'WebAura (Web Designing)',
                    timings: {
                        registration: '9:00 AM - 9:30 AM',
                        start: '12:00 PM',
                        end: '12:30 PM',
                        prize: '3:00 PM - 4:00 PM'
                    },
                    rules: [
                        'Individual or team of 2',
                        '30 minutes time limit',
                        'Theme/problem statement given on the spot',
                        'Design a single web page or mini-web app based on the theme',
                        'AI tools (ChatGPT, GitHub Copilot, Figma AI, etc.) allowed',
                        'Solutions should be customized and original',
                        'Allowed technologies: HTML, CSS, JavaScript, Bootstrap, Tailwind, React (basics)',
                        'Internet access limited to documentation only (if permitted)',
                        'Pre-built templates/downloading ready-made projects not allowed',
                        'Topics revealed at the start of the event',
                        'Participants must explain their work if asked by judges',
                        'Plagiarism or irrelevant AI-generated outputs leads to disqualification',
                        'Participants must bring their laptop and neccessary accessories ( charger , mouse etc.. )',
                        'Judges\' decision is final',
                        'Judging Criteria:',
                        '  - UI/UX Design & Creativity: 30%',
                        '  - Relevance to Theme: 25%',
                        '  - Functionality & Responsiveness: 20%',
                        '  - Smart Use of AI: 15%',
                        '  - Time Management: 10%'
                    ]
                },
                'protostrike': {
                    title: 'Protostrike (Project Expo)',
                    timings: {
                        registration: '9:00 AM - 9:30 AM',
                        start: '10:45 AM',
                        end: '11:30 AM',
                        prize: '3:00 PM - 4:00 PM'
                    },
                    rules: [
                        'Team of 1-4 members',
                        'Presentation/Demo: 5 minutes per team',
                        'Q&A/Judges\' Questions: 2 minutes per team',
                        'Any type of project: software, hardware, mobile apps, AI/ML, IoT, robotics, or mixed projects',
                        'Projects should ideally cover: Problem Statement, Proposed Solution, Technical Approach, Results/Demo',
                        'Lab/workspace and power supply provided',
                        'Participants must bring all required equipment/devices/materials for the demo',
                        'Internet access allowed if required for project demo',
                        'Teams must be present at their project stall during assigned time',
                        'Judges may interact, ask questions, or test project functionality',
                        'Plagiarism or showcasing someone else\'s project leads to disqualification',
                        'Teams must ensure safety and proper usage of electrical/hardware components',
                        'Judges\' decision is final and binding',
                        'Judging Criteria:',
                        '  - Innovation & Creativity: 25%',
                        '  - Technical Complexity & Functionality: 25%',
                        '  - Impact & Usefulness: 20%',
                        '  - Presentation & Demo Quality: 20%',
                        '  - Team Interaction & Q&A Handling: 10%'
                    ]
                },
                'vision-slides': {
                    title: 'Vision Slides (Paper Presentation)',
                    timings: {
                        registration: '9:00 AM - 9:30 AM',
                        start: '10:45 AM',
                        end: '11:30 AM',
                        prize: '3:00 PM - 4:00 PM'
                    },
                    rules: [
                        'Team of up to 4 members',
                        'Presentation Time: 5 minutes per team',
                        'Q&A Time: 1 minute after presentation',
                        'Topics related to IT, AI, and Technology (chosen in advance)',
                        'Presentations should cover: Problem Statement, Proposed Solution, Technical Approach, Results/Impact',
                        'PowerPoint, Google Slides, or PDF formats accepted',
                        'Projector and screen provided',
                        'Participants must bring their own laptops or storage devices',
                        'Internet usage allowed only if required for live demo (with prior permission)',
                        'Maximum presentation time: 5 minutes (overstepping leads to marks deduction)',
                        'Judges will ask questions for 1 minute after presentation',
                        'Plagiarism or using others\' work without citation leads to disqualification',
                        'Judges\' decision is final and binding',
                        'Judging Criteria:',
                        '  - Content Quality & Relevance: 30%',
                        '  - Innovation/Creativity: 25%',
                        '  - Presentation Skills & Clarity: 20%',
                        '  - Technical Depth & Accuracy: 15%',
                        '  - Q&A Handling: 10%'
                    ]
                },
                'beatlink': {
                    title: 'Beatlink (Connections)',
                    timings: {
                        registration: '9:00 AM - 9:30 AM',
                        start: '1:35 PM',
                        end: '2:05 PM',
                        prize: '3:00 PM - 4:00 PM'
                    },
                    rules: [
                        'Team of 4 members',
                        '2 minutes per question',
                        '3 rounds, each containing 6 questions',
                        'Pictures/emoji clues/posters will be displayed',
                        'Teams must identify the correct song from the given clue',
                        'Teams must answer only when prompted by the host',
                        'Discussion allowed only within the team',
                        'Once an answer is given, it cannot be changed',
                        'Use of mobile phones or external help is strictly prohibited',
                        'If a team fails to answer in time, question passed to next team or cancelled',
                        'Tie-breaker round in case of a tie',
                        'Decision of judges/organizers is final and binding',
                        'Scoring:',
                        '  - Correct Answer: +10 points',
                        '  - Passed Question (if allowed): +5 points',
                        '  - Wrong Answer: 0 points'
                    ]
                },
                'true-track': {
                    title: 'True Track (BGM Finder)',
                    timings: {
                        registration: '9:00 AM - 9:30 AM',
                        start: '1:35 PM',
                        end: '2:05 PM',
                        prize: '3:00 PM - 4:00 PM'
                    },
                    rules: [
                        'Team of 4 members',
                        '1 minute per question',
                        '3 rounds, each containing 5 questions',
                        'Short background music/instrumental clip will be played',
                        'Teams must identify the correct song based on the BGM',
                        'Teams must answer only when prompted by the host',
                        'Discussion allowed only within the team',
                        'Once an answer is given, it cannot be changed',
                        'Use of mobile phones or external help is strictly prohibited',
                        'If a team fails to answer in time, question passed to next team or cancelled',
                        'Tie-breaker round in case of a tie',
                        'Decision of judges/organizers is final and binding',
                        'Scoring:',
                        '  - Correct Answer: +10 points',
                        '  - Passed Question (if allowed): +5 points',
                        '  - Wrong Answer: 0 points'
                    ]
                },
                'snap-sphere': {
                    title: 'Snap Sphere (Photography)',
                    timings: {
                        registration: '9:00 AM - 9:30 AM',
                        start: 'All day event',
                        end: 'Submission by 3:00 PM',
                        prize: '3:00 PM - 4:00 PM'
                    },
                    rules: [
                        'Individual participation (1 member per team)',
                        'Time limit announced on the spot',
                        'Theme: Capture a photograph of our college',
                        'Each participant should submit one original photograph',
                        'Editing allowed but should be minimal (basic brightness/contrast/color correction)',
                        'Use of stock images, previously clicked photos, or plagiarized work is prohibited',
                        'Photos must be taken within college premises during event time',
                        'Offensive, irrelevant, or copied content leads to disqualification',
                        'Only one entry per participant allowed',
                        'Camera or mobile phones can be used (no restriction on device)',
                        'Heavy editing, filters, or AI-generated photos not allowed',
                        'Submission must be made before 3:00 PM (late entries not accepted)',
                        'Send photograph to WhatsApp number provided by organizers',
                        'File format: JPEG/PNG only',
                        'Decision of judges/organizers is final and binding'
                    ]
                },
                'mr-galacticos': {
                    title: 'Mr. Galacticos (Fitness)',
                    timings: {
                        registration: '9:00 AM - 9:30 AM',
                        start: '2:10 PM',
                        end: '3:00 PM',
                        prize: '3:00 PM - 4:00 PM'
                    },
                    rules: [
                        'Individual participation (1 member per participant)',
                        'Event duration: 1 hour',
                        '3 rounds competition:',
                        '  - Round 1: Push-Ups (30 push-ups)',
                        '  - Round 2: Deadlift (maximum weight lifted safely)',
                        '  - Round 3: Dumbbell Hang (hold for maximum time)',
                        'Participants must perform all exercises under supervision',
                        'Proper technique and safety mandatory',
                        'Each participant completes rounds individually',
                        'Participants should bring their own workout gear',
                        'Use of performance-enhancing substances or assistance prohibited',
                        'Decision of judges/organizers is final and binding',
                        'Scoring:',
                        '  - Push-Ups: Completion with proper form - full points',
                        '  - Deadlift: Heaviest safe weight lifted',
                        '  - Dumbbell Hang: Longest hold time',
                        'Total score across all rounds determines winner'
                    ]
                },
                'esports': {
                    title: 'Esports (Free Fire)',
                    timings: {
                        registration: '9:00 AM - 9:30 AM',
                        start: '2:10 PM',
                        end: '3:00 PM',
                        prize: 'After final match'
                    },
                    rules: [
                        'Team of 4 members',
                        'Tournament duration announced by organizers',
                        '5 rounds in Clash Squad (Room Match) mode',
                        'Knockout style: Teams that eliminate opponents move to next round',
                        'Only 5 guns available per match',
                        'All players must be present on spot during matches',
                        'Use of hack files, holograms, PC emulators, or unfair tools prohibited',
                        'Any team violating rules will be disqualified immediately',
                        'Arguments or disputes during event lead to immediate disqualification',
                        'Teams must follow instructions of organizers/coordinators',
                        'Players must use their own mobile devices and participate on-site',
                        'Teams that eliminate opponents progress further',
                        'Team that survives all rounds and wins final match is declared winner',
                        'Decision of organizers is final and binding'
                    ]
                }
            };
            
            // Filter functionality
            filterButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // Update active button
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    this.classList.add('active');
                    
                    const filter = this.getAttribute('data-filter');
                    
                    // Filter event cards
                    eventCards.forEach(card => {
                        if (filter === 'all' || card.getAttribute('data-category') === filter) {
                            card.style.display = 'block';
                            // Add fade-in animation
                            card.classList.remove('fade-in');
                            void card.offsetWidth; // Trigger reflow
                            card.classList.add('fade-in');
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            });
            
            // Rules modal functionality
            rulesButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const eventKey = this.getAttribute('data-event');
                    const event = eventData[eventKey];
                    
                    if (event) {
                        // Populate modal with event data
                        document.getElementById('modalEventTitle').textContent = event.title;
                        
                        document.getElementById('modalRegistrationTime').textContent = event.timings.registration;
                        document.getElementById('modalStartTime').textContent = event.timings.start;
                        document.getElementById('modalEndTime').textContent = event.timings.end;
                        document.getElementById('modalPrizeTime').textContent = event.timings.prize;
                        
                        const rulesList = document.getElementById('modalRulesList');
                        rulesList.innerHTML = '';
                        event.rules.forEach(rule => {
                            const li = document.createElement('li');
                            li.textContent = rule;
                            rulesList.appendChild(li);
                        });
                        
                        // Show modal
                        modal.style.display = 'flex';
                    }
                });
            });
            
            // Close modal
            closeBtn.addEventListener('click', function() {
                modal.style.display = 'none';
            });
            
            // Close modal when clicking outside
            window.addEventListener('click', function(event) {
                if (event.target === modal) {
                    modal.style.display = 'none';
                }
            });
            
            // Add some animation on scroll
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = 1;
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, observerOptions);
            
            // Apply initial styles for animation
            document.querySelectorAll('.event-card').forEach(card => {
                card.style.opacity = 0;
                card.style.transform = 'translateY(20px)';
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                observer.observe(card);
            });
        });
        //end of card rules and cards


        //TIMER START 
        const targetDate = new Date("October 9, 2025 00:00:00").getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const timeLeft = targetDate - now;

    if (timeLeft <= 0) {
      document.querySelector(".countdown-number").innerText = "0";
      document.querySelectorAll(".countdown-number").forEach(el => el.innerText = "0");
      return;
    }

    // Calculate time parts
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    // Update HTML
    const numbers = document.querySelectorAll(".countdown-number");
    if (numbers.length >= 4) {
      numbers[0].innerText = days;
      numbers[1].innerText = hours;
      numbers[2].innerText = minutes;
      numbers[3].innerText = seconds;
    }
  }

  // Run immediately and then every second
  updateCountdown();
  setInterval(updateCountdown, 1000);

  ///faq section code start 
  document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    const categoryButtons = document.querySelectorAll('.category-btn');
    const searchInput = document.getElementById('faqSearch');
    const noResults = document.getElementById('noResults');
    
    // Toggle FAQ items
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
    
    // Category filtering
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const category = button.getAttribute('data-category');
            filterFAQs(category, searchInput.value);
        });
    });
    
    // Search functionality
    searchInput.addEventListener('input', () => {
        const activeCategory = document.querySelector('.category-btn.active').getAttribute('data-category');
        filterFAQs(activeCategory, searchInput.value);
    });
    
    // Filter function
    function filterFAQs(category, searchTerm) {
        let visibleCount = 0;
        
        faqItems.forEach(item => {
            const categories = item.getAttribute('data-categories').split(' ');
            const question = item.querySelector('.faq-question span').textContent.toLowerCase();
            const answer = item.querySelector('.faq-answer p').textContent.toLowerCase();
            const searchLower = searchTerm.toLowerCase();
            
            const categoryMatch = category === 'all' || categories.includes(category);
            const searchMatch = searchTerm === '' || 
                               question.includes(searchLower) || 
                               answer.includes(searchLower);
            
            if (categoryMatch && searchMatch) {
                item.style.display = 'block';
                visibleCount++;
            } else {
                item.style.display = 'none';
            }
        });
        
        // Show/hide no results message
        if (visibleCount === 0) {
            noResults.style.display = 'block';
        } else {
            noResults.style.display = 'none';
        }
    }
    
    // Open first FAQ by default on mobile for better UX
    if (window.innerWidth < 768) {
        faqItems[0].classList.add('active');
    }
});

  ///faq ends


  //cursor start 

const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

 window.addEventListener("mousemove", function (e) {
const posX = e.clientX;
const posY = e.clientY; 

cursorDot.style.left = `${posX}px`;
cursorDot.style.top = `${posY}px`;
cursorOutline.style.left = `${posX}px`;
cursorOutline.style.top = `${posY}px`;

cursorOutline.animate(
    {
        left: `${posX}px`,
        top: `${posY}px`
    },
    { duration: 800, fill: "forwards" }
);
});