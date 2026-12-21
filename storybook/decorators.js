export const componentDecorator = (Story) => {
  return `
    <div class="au-body au-grid">
      <div class="container">
        <div class="row">
          ${Story()}
        </div>
      </div>
    </div>
  `;
};

export const fullPageDecorator = (Story) => `<div class="au-body au-grid">${Story()}</div>`;
