# Keysmith — Password Generator

A local random password generator with configurable length.

## Features

- Generate passwords from uppercase and lowercase letters, numbers, and symbols
- Choose a length from 8 to 64 characters
- Tap the generated field to select the password for manual copying
- Passwords are not transmitted or stored by the app

## Security limitation

This beginner-friendly demo uses JavaScript's `Math.random()`, which is not a cryptographically secure random source. Do not rely on it for high-value accounts or sensitive credentials. A production password manager should use the Web Crypto API.

## Run locally

Open `index.html` in a modern browser. No package installation or build step is required.

## Technology

Semantic HTML, project-specific CSS, and beginner-readable vanilla JavaScript. JavaScript handles generation and validation; CSS handles presentation.

## GitHub Pages

Publish the `main` branch from the repository root in GitHub Pages settings. Asset paths are relative to the repository root, so the project supports repository subpaths.
