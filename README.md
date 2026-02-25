# Cursor Gravity Playground

Cursor Gravity Playground is an interactive canvas project built using HTML, CSS and JavaScript.

This project creates multiple particles on the screen that react to the movement of the mouse. The particles either move towards the cursor or move away from it depending on the selected mode.

## Project Overview

The playground has two modes:

Gravity Mode
Particles move towards the cursor when it comes close.

Repel Mode
Particles move away from the cursor when it comes close.

When the cursor moves away, particles smoothly return to their original position.

## Features

* Interactive particle animation
* Mouse tracking
* Gravity and repel mode toggle
* Smooth animation using requestAnimationFrame
* Clean full screen canvas design

## What I Learned

While building this project, I practiced:

* Working with the HTML canvas element
* Using getContext to draw shapes
* Tracking mouse position in real time
* Calculating distance using basic math
* Creating force based movement
* Using requestAnimationFrame for smooth animation
* Object oriented programming with classes

This project helped me understand how JavaScript can be used to create interactive visual experiences instead of only static web pages.

## Technologies Used

* HTML
* CSS
* JavaScript
* Canvas API

## How It Works

* The canvas fills the entire screen
* 400 particles are randomly created
* The mouse position is tracked
* Each particle calculates its distance from the cursor
* If close, it moves toward or away from the cursor
* If far, it slowly returns to its original position
* The animation runs continuously using requestAnimationFrame

## How to Use

1. Open the project in your browser
2. Move your mouse around the screen
3. Click the toggle button to switch between gravity and repel mode
4. Watch the particles react in real time

## Live Demo
https://hooriashujaat098.github.io/cursor-gravity-playground/

