import React from "react";  
import { render, screen } from "@testing-library/react";
import Greeting from "../components/Greeting";



describe("Greeting", () => {
  it("muestra el nombre recibido por props", () => {
    render(<Greeting name="Vermen" />);
    expect(screen.getByText(/Hello, Vermen!/)).toBeInTheDocument();
  });
});
