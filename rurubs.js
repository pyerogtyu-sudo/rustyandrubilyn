/* =========================================
   RUSRUB — INTERACTIVE STORYBOOK
   SCENE ATMOSPHERE EDITION
========================================= */


/* =========================================
   ELEMENTS
========================================= */

const pages =
    document.querySelectorAll(".story-page");

const previousButton =
    document.getElementById("previousButton");

const nextButton =
    document.getElementById("nextButton");

const startButton =
    document.getElementById("startStory");

const currentPageDisplay =
    document.getElementById("currentPage");

const progressFill =
    document.getElementById("progressFill");

const progressBar =
    document.querySelector(".progress-bar");


/* =========================================
   SETTINGS
========================================= */

let currentPage = 1;

const totalPages = pages.length;

let isAnimating = false;

let touchStartX = 0;
let touchStartY = 0;

let touchEndX = 0;
let touchEndY = 0;


/* =========================================
   ATMOSPHERE
========================================= */

const ambientBackground =
    document.querySelector(".ambient-background");


/*
 * Remove old scene atmosphere classes.
 */

function clearAtmosphere() {

    if (!ambientBackground) {
        return;
    }

    ambientBackground.classList.remove(
        "forest-mode",
        "drought-mode",
        "wind-mode",
        "tired-mode",
        "spring-mode",
        "golden-mode",
        "ending-mode"
    );

}


/*
 * Add the atmosphere belonging
 * to the current story page.
 */

function setAtmosphere(pageNumber) {

    clearAtmosphere();

    if (!ambientBackground) {
        return;
    }


    switch (pageNumber) {

        /* ---------------------------------
           COVER
        --------------------------------- */

        case 1:

            ambientBackground.classList.add(
                "forest-mode"
            );

            break;


        /* ---------------------------------
           FOREST
        --------------------------------- */

        case 2:

            ambientBackground.classList.add(
                "forest-mode"
            );

            break;


        /* ---------------------------------
           DROUGHT
        --------------------------------- */

        case 3:

            ambientBackground.classList.add(
                "drought-mode"
            );

            break;


        /* ---------------------------------
           MAYA FLYING
        --------------------------------- */

        case 4:

            ambientBackground.classList.add(
                "wind-mode"
            );

            break;


        /* ---------------------------------
           MAYA TIRED
        --------------------------------- */

        case 5:

            ambientBackground.classList.add(
                "tired-mode"
            );

            break;


        /* ---------------------------------
           FOREST / PAGONG
        --------------------------------- */

        case 6:

            ambientBackground.classList.add(
                "forest-mode"
            );

            break;


        /* ---------------------------------
           HIDDEN SPRING
        --------------------------------- */

        case 7:

            ambientBackground.classList.add(
                "spring-mode"
            );

            break;


        /* ---------------------------------
           REALIZATION
        --------------------------------- */

        case 8:

            ambientBackground.classList.add(
                "golden-mode"
            );

            break;


        /* ---------------------------------
           ENDING
        --------------------------------- */

        case 9:

            ambientBackground.classList.add(
                "ending-mode"
            );

            break;


        default:

            ambientBackground.classList.add(
                "forest-mode"
            );

    }

}


/* =========================================
   SHOW PAGE
========================================= */

function showPage(
    pageNumber,
    direction = "forward"
) {

    if (
        pageNumber < 1 ||
        pageNumber > totalPages
    ) {
        return;
    }


    if (
        pageNumber === currentPage &&
        document.querySelector(
            ".story-page.active"
        )
    ) {

        return;

    }


    if (isAnimating) {
        return;
    }


    isAnimating = true;


    /* -----------------------------------------
       REMOVE CURRENT PAGE CLASSES
    ----------------------------------------- */

    pages.forEach((page) => {

        page.classList.remove(
            "active",
            "page-forward",
            "page-backward"
        );

    });


    /* -----------------------------------------
       TARGET PAGE
    ----------------------------------------- */

    const targetPage =
        document.querySelector(
            `.story-page[data-page="${pageNumber}"]`
        );


    if (!targetPage) {

        isAnimating = false;

        return;

    }


    /* -----------------------------------------
       PAGE DIRECTION
    ----------------------------------------- */

    if (
        direction === "backward"
    ) {

        targetPage.classList.add(
            "page-backward"
        );

    } else {

        targetPage.classList.add(
            "page-forward"
        );

    }


    /* -----------------------------------------
       FORCE ANIMATION RESTART
    ----------------------------------------- */

    void targetPage.offsetWidth;


    /* -----------------------------------------
       ACTIVATE
    ----------------------------------------- */

    targetPage.classList.add(
        "active"
    );


    /* -----------------------------------------
       UPDATE CURRENT PAGE
    ----------------------------------------- */

    currentPage =
        pageNumber;


    /* -----------------------------------------
       UPDATE UI
    ----------------------------------------- */

    updateNavigation();


    /* -----------------------------------------
       UPDATE ATMOSPHERE
    ----------------------------------------- */

    setAtmosphere(
        currentPage
    );


    /* -----------------------------------------
       RESET PAGE SCROLL
    ----------------------------------------- */

    const pageContent =
        targetPage.querySelector(
            ".page-content"
        );


    if (pageContent) {

        pageContent.scrollTop = 0;

    }


    /* -----------------------------------------
       RESET PARALLAX
    ----------------------------------------- */

    resetImageParallax();


    /* -----------------------------------------
       RELEASE ANIMATION LOCK
    ----------------------------------------- */

    window.setTimeout(
        () => {

            isAnimating = false;

        },
        720
    );

}


/* =========================================
   UPDATE NAVIGATION
========================================= */

function updateNavigation() {

    if (currentPageDisplay) {

        currentPageDisplay.textContent =
            currentPage;

    }


    /* -----------------------------------------
       PROGRESS
    ----------------------------------------- */

    const progress =
        (currentPage / totalPages) * 100;


    if (progressFill) {

        progressFill.style.width =
            `${progress}%`;

    }


    if (progressBar) {

        progressBar.setAttribute(
            "aria-valuenow",
            currentPage
        );

        progressBar.setAttribute(
            "aria-valuemax",
            totalPages
        );

    }


    /* -----------------------------------------
       PREVIOUS BUTTON
    ----------------------------------------- */

    if (previousButton) {

        previousButton.disabled =
            currentPage === 1;

    }


    /* -----------------------------------------
       NEXT BUTTON
    ----------------------------------------- */

    if (nextButton) {

        nextButton.disabled =
            currentPage === totalPages;

    }


    /* -----------------------------------------
       NEXT LABEL
    ----------------------------------------- */

    if (nextButton) {

        const label =
            nextButton.querySelector(
                "span:not(.arrow)"
            );


        if (label) {

            if (
                currentPage === totalPages
            ) {

                label.textContent =
                    "Tapos";

            } else {

                label.textContent =
                    "Susunod";

            }

        }

    }

}


/* =========================================
   NEXT PAGE
========================================= */

function nextPage() {

    if (
        currentPage <
        totalPages
    ) {

        showPage(
            currentPage + 1,
            "forward"
        );

    }

}


/* =========================================
   PREVIOUS PAGE
========================================= */

function previousPage() {

    if (
        currentPage >
        1
    ) {

        showPage(
            currentPage - 1,
            "backward"
        );

    }

}


/* =========================================
   NAVIGATION BUTTONS
========================================= */

if (nextButton) {

    nextButton.addEventListener(
        "click",
        nextPage
    );

}


if (previousButton) {

    previousButton.addEventListener(
        "click",
        previousPage
    );

}


/* =========================================
   START STORY
========================================= */

if (startButton) {

    startButton.addEventListener(
        "click",
        () => {

            startButton.blur();

            showPage(
                2,
                "forward"
            );

        }
    );

}


/* =========================================
   KEYBOARD
========================================= */

document.addEventListener(
    "keydown",
    (event) => {

        /*
         * Ignore navigation when typing.
         */

        if (
            event.target.tagName === "INPUT" ||
            event.target.tagName === "TEXTAREA"
        ) {

            return;

        }


        /* NEXT */

        if (
            event.key === "ArrowRight" ||
            event.key === "ArrowDown"
        ) {

            event.preventDefault();

            nextPage();

        }


        /* SPACE */

        if (
            event.key === " "
        ) {

            event.preventDefault();

            nextPage();

        }


        /* PREVIOUS */

        if (
            event.key === "ArrowLeft" ||
            event.key === "ArrowUp"
        ) {

            event.preventDefault();

            previousPage();

        }


        /* FIRST PAGE */

        if (
            event.key === "Home"
        ) {

            event.preventDefault();

            if (
                currentPage !== 1
            ) {

                showPage(
                    1,
                    "backward"
                );

            }

        }


        /* LAST PAGE */

        if (
            event.key === "End"
        ) {

            event.preventDefault();

            if (
                currentPage !== totalPages
            ) {

                showPage(
                    totalPages,
                    "forward"
                );

            }

        }

    }
);


/* =========================================
   TOUCH START
========================================= */

document.addEventListener(
    "touchstart",
    (event) => {

        const touch =
            event.changedTouches[0];

        touchStartX =
            touch.screenX;

        touchStartY =
            touch.screenY;

    },
    {
        passive: true
    }
);


/* =========================================
   TOUCH END
========================================= */

document.addEventListener(
    "touchend",
    (event) => {

        const touch =
            event.changedTouches[0];

        touchEndX =
            touch.screenX;

        touchEndY =
            touch.screenY;

        handleSwipe();

    },
    {
        passive: true
    }
);


/* =========================================
   HANDLE SWIPE
========================================= */

function handleSwipe() {

    const distanceX =
        touchEndX -
        touchStartX;

    const distanceY =
        touchEndY -
        touchStartY;


    /*
     * Ignore vertical swipes.
     */

    if (
        Math.abs(distanceX) <
        Math.abs(distanceY)
    ) {

        return;

    }


    /*
     * Ignore tiny movements.
     */

    if (
        Math.abs(distanceX) < 60
    ) {

        return;

    }


    if (
        distanceX < 0
    ) {

        nextPage();

    } else {

        previousPage();

    }

}


/* =========================================
   COVER ELEMENTS
========================================= */

const cover =
    document.querySelector(
        ".story-page[data-page='1']"
    );

const coverContent =
    document.querySelector(
        ".cover-content"
    );

const coverImage =
    document.querySelector(
        ".cover-page .cover-image img"
    );

const coverPanel =
    document.querySelector(
        ".cover-panel"
    );


/* =========================================
   COVER MOUSE EFFECT
========================================= */

if (
    cover &&
    coverContent
) {

    cover.addEventListener(
        "mousemove",
        (event) => {

            if (
                window.innerWidth <= 900
            ) {

                return;

            }


            const rect =
                cover.getBoundingClientRect();


            const mouseX =
                (
                    event.clientX -
                    rect.left
                ) /
                rect.width;


            const mouseY =
                (
                    event.clientY -
                    rect.top
                ) /
                rect.height;


            /* ---------------------------------
               CONTENT DEPTH
            --------------------------------- */

            const contentX =
                (mouseX - .5) * 10;

            const contentY =
                (mouseY - .5) * 8;


            coverContent.style.transform =
                `translate(
                    ${contentX}px,
                    ${contentY}px
                )`;


            /* ---------------------------------
               IMAGE DEPTH
            --------------------------------- */

            if (coverImage) {

                const imageX =
                    (mouseX - .5) * -7;

                const imageY =
                    (mouseY - .5) * -7;


                coverImage.style.transform =
                    `scale(1.055)
                     translate(
                        ${imageX}px,
                        ${imageY}px
                     )`;

            }


            /* ---------------------------------
               PANEL DEPTH
            --------------------------------- */

            if (coverPanel) {

                const panelX =
                    (mouseX - .5) * 2;

                const panelY =
                    (mouseY - .5) * 2;


                coverPanel.style.transform =
                    `translate(
                        ${panelX}px,
                        ${panelY}px
                    )`;

            }

        }
    );


    cover.addEventListener(
        "mouseleave",
        resetCoverMotion
    );

}


/* =========================================
   RESET COVER MOTION
========================================= */

function resetCoverMotion() {

    if (coverContent) {

        coverContent.style.transform =
            "translate(0, 0)";

    }


    if (coverImage) {

        coverImage.style.transform =
            "scale(1.025)";

    }


    if (coverPanel) {

        coverPanel.style.transform =
            "translate(0, 0)";

    }

}


/* =========================================
   IMAGE PARALLAX
========================================= */

window.addEventListener(
    "mousemove",
    (event) => {

        if (
            window.innerWidth <= 900
        ) {

            return;

        }


        /*
         * Cover has its own system.
         */

        if (
            currentPage === 1
        ) {

            return;

        }


        const activeImage =
            document.querySelector(
                ".story-page.active .page-image img"
            );


        if (!activeImage) {

            return;

        }


        const x =
            (
                event.clientX /
                window.innerWidth -
                .5
            ) * 4;


        const y =
            (
                event.clientY /
                window.innerHeight -
                .5
            ) * 4;


        activeImage.style.transform =
            `scale(1.04)
             translate(
                ${x}px,
                ${y}px
             )`;

    }
);


/* =========================================
   RESET IMAGE PARALLAX
========================================= */

function resetImageParallax() {

    const activeImage =
        document.querySelector(
            ".story-page.active .page-image img"
        );


    if (
        activeImage &&
        currentPage !== 1
    ) {

        activeImage.style.transform =
            "scale(1.025)";

    }

}


window.addEventListener(
    "mouseleave",
    resetImageParallax
);


/* =========================================
   SCENE EFFECT INTENSITY
========================================= */

function updateEffectIntensity() {

    if (!ambientBackground) {
        return;
    }


    /*
     * Forest pages get more life.
     */

    if (
        currentPage === 1 ||
        currentPage === 2 ||
        currentPage === 6
    ) {

        ambientBackground.style.setProperty(
            "--firefly-opacity",
            "1"
        );

        ambientBackground.style.setProperty(
            "--leaf-opacity",
            "1"
        );

    }


    /*
     * Drought becomes quieter.
     */

    if (
        currentPage === 3
    ) {

        ambientBackground.style.setProperty(
            "--firefly-opacity",
            "0"
        );

        ambientBackground.style.setProperty(
            "--leaf-opacity",
            ".25"
        );

    }


    /*
     * Spring becomes magical.
     */

    if (
        currentPage === 7
    ) {

        ambientBackground.style.setProperty(
            "--firefly-opacity",
            "1.2"
        );

        ambientBackground.style.setProperty(
            "--leaf-opacity",
            ".8"
        );

    }

}


/* =========================================
   UPDATE EFFECTS AFTER PAGE CHANGE
========================================= */

const originalShowPage =
    showPage;


/*
 * Keep the atmosphere synchronized
 * whenever navigation occurs.
 */

function syncStoryAtmosphere() {

    setAtmosphere(
        currentPage
    );

    updateEffectIntensity();

}


/* =========================================
   RESIZE
========================================= */

window.addEventListener(
    "resize",
    () => {

        if (
            window.innerWidth <= 900
        ) {

            resetCoverMotion();

            resetImageParallax();

        }

    }
);


/* =========================================
   INITIALIZE
========================================= */

function initializeStorybook() {

    /*
     * Activate first page manually
     * so initialization does not get
     * blocked by currentPage = 1.
     */

    const firstPage =
        document.querySelector(
            `.story-page[data-page="1"]`
        );


    if (firstPage) {

        firstPage.classList.add(
            "active",
            "page-forward"
        );

    }


    currentPage = 1;


    updateNavigation();

    setAtmosphere(1);

    updateEffectIntensity();


    console.log(
        "🌿 Rusrub Interactive Storybook initialized."
    );

}


initializeStorybook();