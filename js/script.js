// ============================================================================
// Tip Calculator App - Script principal
// ============================================================================

(function () {
  "use strict";

  // --------------------------------------------------------------------------
  // Seletores de elementos
  // --------------------------------------------------------------------------

  const billInput = document.getElementById("bill");
  const peopleInput = document.getElementById("people");
  const customTipInput = document.getElementById("custom-tip");
  const tipButtons = document.querySelectorAll(".tip-btn");
  const peopleInputWrapper = document.querySelector("[data-input-people]");
  const peopleErrorEl = document.getElementById("people-error");

  const tipPerPersonEl = document.getElementById("tip-per-person");
  const totalPerPersonEl = document.getElementById("total-per-person");

  const resetBtn = document.getElementById("reset-btn");

  // Estado atual
  let selectedTipPercent = null;

  // --------------------------------------------------------------------------
  // Funções utilitárias
  // --------------------------------------------------------------------------

  function parseInputNumber(input) {
    const value = parseFloat(input.value);
    return isNaN(value) ? 0 : value;
  }

  function setActiveTipButton(button) {
    tipButtons.forEach((btn) => btn.classList.remove("tip-btn--active"));
    if (button) {
      button.classList.add("tip-btn--active");
    }
  }

  function clearCustomTip() {
    customTipInput.value = "";
  }

  function formatCurrency(value) {
    return value.toFixed(2);
  }

  function setResetState(enabled) {
    resetBtn.disabled = !enabled;
  }

  function isInitialState() {
    const bill = parseInputNumber(billInput);
    const people = parseInputNumber(peopleInput);
    const customTip = parseInputNumber(customTipInput);

    const noTipButtonActive = !Array.from(tipButtons).some((btn) =>
      btn.classList.contains("tip-btn--active")
    );

    return (
      bill === 0 &&
      people === 0 &&
      customTip === 0 &&
      noTipButtonActive &&
      tipPerPersonEl.textContent === "0.00" &&
      totalPerPersonEl.textContent === "0.00"
    );
  }

  // --------------------------------------------------------------------------
  // Validação
  // --------------------------------------------------------------------------

  function validatePeople() {
    const people = parseInputNumber(peopleInput);

    if (!people || people <= 0) {
      peopleErrorEl.textContent = "Can't be zero";
      peopleInputWrapper.classList.add("input--error");
      return false;
    }

    peopleErrorEl.textContent = "";
    peopleInputWrapper.classList.remove("input--error");
    return true;
  }

  // --------------------------------------------------------------------------
  // Cálculos
  // --------------------------------------------------------------------------

  function getCurrentTipPercent() {
    if (selectedTipPercent !== null) {
      return selectedTipPercent;
    }

    const customValue = parseInputNumber(customTipInput);
    return customValue > 0 ? customValue : 0;
  }

  function calculateTipPerPerson(bill, tipPercent, people) {
    const tipTotal = (bill * tipPercent) / 100;
    return people > 0 ? tipTotal / people : 0;
  }

  function calculateTotalPerPerson(bill, tipPercent, people) {
    const tipPerPerson = calculateTipPerPerson(bill, tipPercent, people);
    return people > 0 ? bill / people + tipPerPerson : 0;
  }

  function updateResults() {
    const bill = parseInputNumber(billInput);
    const people = parseInputNumber(peopleInput);
    const tipPercent = getCurrentTipPercent();

    // Validação de número de pessoas
    const peopleValid = validatePeople();

    // Se qualquer dado essencial estiver inválido, zerar os resultados
    if (bill <= 0 || !peopleValid) {
      tipPerPersonEl.textContent = "0.00";
      totalPerPersonEl.textContent = "0.00";
      setResetState(!isInitialState());
      return;
    }

    const tipPerPerson = calculateTipPerPerson(bill, tipPercent, people);
    const totalPerPerson = calculateTotalPerPerson(bill, tipPercent, people);

    tipPerPersonEl.textContent = formatCurrency(tipPerPerson);
    totalPerPersonEl.textContent = formatCurrency(totalPerPerson);

    setResetState(!isInitialState());
  }

  // --------------------------------------------------------------------------
  // Reset
  // --------------------------------------------------------------------------

  function resetAll() {
    billInput.value = "";
    peopleInput.value = "";
    customTipInput.value = "";
    selectedTipPercent = null;
    setActiveTipButton(null);

    peopleErrorEl.textContent = "";
    peopleInputWrapper.classList.remove("input--error");

    tipPerPersonEl.textContent = "0.00";
    totalPerPersonEl.textContent = "0.00";

    setResetState(false);
  }

  // --------------------------------------------------------------------------
  // Event listeners
  // --------------------------------------------------------------------------

  // Tip buttons
  tipButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const tipValue = parseFloat(button.dataset.tip);

      selectedTipPercent = tipValue;
      setActiveTipButton(button);

      // Limpa custom tip ao selecionar um botão
      clearCustomTip();

      updateResults();
    });
  });

  // Custom tip input
  customTipInput.addEventListener("input", () => {
    const customValue = parseInputNumber(customTipInput);

    if (customValue > 0) {
      selectedTipPercent = null;
      setActiveTipButton(null);
    }

    updateResults();
  });

  // Bill & people inputs
  billInput.addEventListener("input", () => {
    updateResults();
  });

  peopleInput.addEventListener("input", () => {
    updateResults();
  });

  // Reset
  resetBtn.addEventListener("click", () => {
    if (resetBtn.disabled) return;
    resetAll();
  });

  // Evita submit padrão caso o usuário pressione Enter no form
  const form = document.querySelector(".form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
    });
  }

  // Estado inicial
  resetAll();
})();