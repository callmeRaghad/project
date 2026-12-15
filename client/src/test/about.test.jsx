import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import '@testing-library/jest-dom/vitest';
import About from "../components/About";
import React from "react";

describe("About", () => {

    it("Should render About heading", () => {
        render(<About />);
        const element = screen.getByRole('heading', { level: 2 });
        expect(element).toBeInTheDocument();
    });

    it("Should display the logo", () => {
        render(<About />);
        const image = screen.getByAltText('Vinyl & Vibes Logo');
        expect(image).toBeInTheDocument();
    });

    it("Should display the description", () => {
        render(<About />);
        const text = screen.queryByText(/music store dedicated/i);
        expect(text).toBeInTheDocument();
    });

    it("Should display the motto", () => {
        render(<About />);
        const text = screen.queryByText(/Feel the music. Love the vinyl./i);
        expect(text).toBeInTheDocument();
    });

});