document.addEventListener('DOMContentLoaded', () => {
    /* =============================================================================
       INITIALISATION & RECUPERATION DU DOM
       ============================================================================= */
    const uiElements = {
        wordCards: document.querySelectorAll('.interactive-item'),
        targetZone: document.getElementById('ui-target-zone'),
        sourceZone: document.getElementById('ui-source-zone'),
        validateBtn: document.getElementById('ui-validate-btn'),
        feedbackDisplay: document.getElementById('ui-feedback-display'),
        placeholderText: document.querySelector('.placeholder-text'),
        pauseTrigger: document.getElementById('ui-pause-trigger'),
        pauseOverlay: document.getElementById('ui-pause-overlay'),
        resumeBtn: document.getElementById('btn-resume')
    };

    /* =============================================================================
       GESTION DES INTERACTIONS (MECANIQUE DE JEU)
       ============================================================================= */
    
    // Initialisation des ecouteurs sur chaque carte de mot
    uiElements.wordCards.forEach(card => {
        card.addEventListener('click', () => {
            // DETECTION DE L'ETAT ACTUEL
            if (card.parentElement.id === 'ui-source-zone') {
                // Action : Placer le mot dans la phrase (Zone Cible)
                moveCardToTarget(card);
            } else {
                // Action : Retirer le mot de la phrase (Retour Source)
                moveCardToSource(card);
            }
        });
    });

    /**
     * Met a jour la visibilite du texte "Glissez les mots ici..."
     * Masque si la zone cible contient au moins une carte.
     */
    function updatePlaceholder() {
        const hasCards = uiElements.targetZone.querySelectorAll('.word-card').length > 0;
        if (hasCards) {
            uiElements.placeholderText.style.display = 'none';
        } else {
            uiElements.placeholderText.style.display = 'block';
        }
    }

    /**
     * Deplace une carte vers la Zone Cible (Target)
     * Applique les classes d'animation et de style "active".
     */
    function moveCardToTarget(card) {
        uiElements.targetZone.appendChild(card);
        
        // Changement d'etat visuel
        card.classList.remove('in-bank');
        card.classList.add('in-sentence');
        
        updatePlaceholder();
        // TODO: Ajouter un son de "clic" ou "connexion" ici
    }

    /**
     * Renvoie une carte vers la Banque de Mots (Source)
     * Reinitialise le style par defaut.
     */
    function moveCardToSource(card) {
        uiElements.sourceZone.appendChild(card);
        
        // Retour a l'etat initial
        card.classList.remove('in-sentence');
        card.classList.add('in-bank');

        updatePlaceholder();
    }

    /* =============================================================================
       LOGIQUE DE VALIDATION (GAMEPLAY LOOP)
       ============================================================================= */
    uiElements.validateBtn.addEventListener('click', () => {
        // Reconstruction de la phrase joueur a partir du DOM
        const currentSentence = Array.from(uiElements.targetZone.children)
            .filter(node => node.classList.contains('word-card')) // Ignore le placeholder
            .map(card => card.textContent)
            .join(' ');

        const correctSentence = "La planete est rouge"; // Reponse attendue (Hardcodee pour le test)

        // VERIFICATION
        if (currentSentence === correctSentence) {
            // CAS : SUCCES
            uiElements.feedbackDisplay.textContent = "CORRECT ! SYSTEME ACTIVE.";
            uiElements.feedbackDisplay.style.color = "#00ff88"; // Vert Cyberpunk
            uiElements.feedbackDisplay.style.textShadow = "0 0 10px #00ff88";
        } else {
            // CAS : ECHEC
            uiElements.feedbackDisplay.textContent = "ERREUR DE TRADUCTION. REESSAYEZ.";
            uiElements.feedbackDisplay.style.color = "#ff0055"; // Rouge Alerte
            uiElements.feedbackDisplay.style.textShadow = "0 0 10px #ff0055";
        }
    });

    /* =============================================================================
       GESTION DU MENU PAUSE
       ============================================================================= */
    uiElements.pauseTrigger.addEventListener('click', () => {
        uiElements.pauseOverlay.classList.remove('hidden'); // Affiche l'overlay
    });

    uiElements.resumeBtn.addEventListener('click', () => {
        uiElements.pauseOverlay.classList.add('hidden'); // Masque l'overlay
    });

    /* =============================================================================
       SYSTEME D'ASTUCES (TIPS SYSTEM)
       ============================================================================= */
    
    // Liste des astuces (Modifiable par les developpeurs)
    const gameTips = [
        "PRO TIP : En francais, l'adjectif de couleur se place souvent APRES le nom.",
        "PRO TIP : Reperez le verbe (action) pour structurer votre phrase rapidement.",
        "PRO TIP : 'The' se traduit par 'Le' ou 'La'. Regardez le genre du mot qui suit !",
        "STRATEGIE : Une erreur ? Cliquez sur un mot dans la zone de reponse pour le retirer.",
        "GRAMMAIRE : 'Planete' est feminin, donc on utilise 'La' et non 'Le'.",
        "ASTUCE : Relisez votre phrase a voix haute avant de cliquer sur VERIFIER."
    ];

    const tipTextElement = document.getElementById('ui-tip-text');

    /**
     * Affiche une astuce aleatoire depuis la liste
     */
    function showRandomTip() {
        if (!tipTextElement || gameTips.length === 0) return;
        
        // Effet de transition (Fade out/in simule)
        tipTextElement.style.opacity = 0;
        
        setTimeout(() => {
            const randomIndex = Math.floor(Math.random() * gameTips.length);
            tipTextElement.textContent = gameTips[randomIndex];
            tipTextElement.style.opacity = 1;
        }, 500);
    }

    // Lancer une premiere astuce au demarrage
    showRandomTip();

    // Optionnel : Changer d'astuce toutes les 10 secondes
    setInterval(showRandomTip, 10000);

});