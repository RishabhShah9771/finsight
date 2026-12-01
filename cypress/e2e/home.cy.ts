describe("Home page", () => {
  it("loads the home page successfully", () => {
    cy.visit("/");

    cy.get("main").should("be.visible");

    cy.get("h1").should("contain.text", "To get started");
  });
});
