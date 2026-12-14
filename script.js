// Nebraska Volleyball Website JavaScript

// FEATURE 1: VOLLEYBALL POSITION SELECTOR

const positionSelect = document.getElementById("position-select");

const positionResult = document.getElementById("position-result");

// Array containing volleyball positions

const positions = [

    {

        name: "setter",

        description: "The setter usually takes the second contact and sets the ball up for a hitter to attack. This player helps run the offense."

    },

    {

        name: "outside",

        description: "The outside hitter attacks from the left side and also helps with passing and defense."

    },

    {

        name: "middle",

        description: "The middle blocker works near the center of the net, trying to block the other team's attacks and hit quick sets."

    },

    {

        name: "libero",

        description: "The libero is a defensive specialist who wears a different-colored jersey and focuses on passing and digging."

    },

    {

        name: "opposite",

        description: "The opposite hitter usually attacks from the right side and can help block the other team's outside hitter."

    },

    {

        name: "defensive",

        description: "A defensive specialist focuses on back-row skills such as serving, passing, and digging."

    }

];

// Check if the position selector exists

if (positionSelect && positionResult) {

    positionSelect.addEventListener("change", function () {

        const chosenPosition = positionSelect.value;

        let foundPosition = false;

        // Loop through the array

        for (let i = 0; i < positions.length; i++) {

            if (positions[i].name === chosenPosition) {

                positionResult.textContent =

                    positions[i].description;

                foundPosition = true;

                break;

            }

        }

        if (!foundPosition) {

            positionResult.textContent =

                "Choose a position to see what that player does.";

        }

    });

}

// FEATURE 2: NEBRASKA VOLLEYBALL QUIZ

const quizForm = document.getElementById("quiz-form");

const quizResult = document.getElementById("quiz-result");

// Correct answers stored in an array

const correctAnswers = ["a", "b", "c"];

// Check if quiz exists on the page

if (quizForm && quizResult) {

    quizForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let score = 0;

        // Check each answer using a loop

        for (let i = 0; i < correctAnswers.length; i++) {

            const questionName = "q" + (i + 1);

            const selectedAnswer =

                quizForm.querySelector(

                    'input[name="' + questionName + '"]:checked'

                );

            if (

                selectedAnswer &&

                selectedAnswer.value === correctAnswers[i]

            ) {

                score++;

            }

        }

        // Display a result based on the score

        if (score === 3) {

            quizResult.textContent =

                "Perfect score! You are a true Husker fan! You got 3 out of 3.";

        } else if (score === 2) {

            quizResult.textContent =

                "Great job! You got 2 out of 3. Go Big Red!";

        } else if (score === 1) {

            quizResult.textContent =

                "You got 1 out of 3. Keep learning about the Huskers!";

        } else {

            quizResult.textContent =

                "You got 0 out of 3. Try again and show your Husker spirit!";

        }

    });

}

