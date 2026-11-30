import { getAddressByCep } from './api.js';

const form = document.querySelector('#cep-form');
const cepInput = document.querySelector('#cep');
const searchButton = document.querySelector('#search-button');
const feedback = document.querySelector('#feedback');
const resultSection = document.querySelector('#result');
const copyButton = document.querySelector('#copy-button');

const resultFields = {
  cep: document.querySelector('#result-cep'),
  street: document.querySelector('#result-street'),
  complement: document.querySelector('#result-complement'),
  neighborhood: document.querySelector('#result-neighborhood'),
  city: document.querySelector('#result-city'),
  state: document.querySelector('#result-state'),
  uf: document.querySelector('#result-uf'),
  ibge: document.querySelector('#result-ibge')
};

let addressToCopy = '';

const formatCep = (value) => {
  const numbers = value.replace(/\D/g, '').slice(0, 8);
  return numbers.length > 5
    ? `${numbers.slice(0, 5)}-${numbers.slice(5)}`
    : numbers;
};

const showFeedback = (message = '', type = 'error') => {
  feedback.textContent = message;
  feedback.classList.toggle('success', type === 'success');
};

const setLoading = (isLoading) => {
  searchButton.disabled = isLoading;
  searchButton.textContent = isLoading ? 'Consultando...' : 'Consultar';
  cepInput.setAttribute('aria-busy', String(isLoading));
};

const renderAddress = (address) => {
  resultFields.cep.textContent = address.cep || 'Não informado';
  resultFields.street.textContent = address.logradouro || 'Não informado';
  resultFields.complement.textContent = address.complemento || 'Não informado';
  resultFields.neighborhood.textContent = address.bairro || 'Não informado';
  resultFields.city.textContent = address.localidade || 'Não informado';
  resultFields.state.textContent = address.estado || 'Não informado';
  resultFields.uf.textContent = address.uf || 'Não informado';
  resultFields.ibge.textContent = address.ibge || 'Não informado';

  addressToCopy = [
    address.logradouro,
    address.complemento,
    address.bairro,
    `${address.localidade || ''} - ${address.uf || ''}`,
    `CEP: ${address.cep || ''}`
  ].filter(Boolean).join(', ');

  resultSection.hidden = false;
};

cepInput.addEventListener('input', () => {
  const previousLength = cepInput.value.length;
  cepInput.value = formatCep(cepInput.value);
  if (cepInput.value.length !== previousLength) {
    cepInput.setSelectionRange(cepInput.value.length, cepInput.value.length);
  }
  if (feedback.textContent) showFeedback();
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const cep = cepInput.value.replace(/\D/g, '');

  if (cep.length !== 8) {
    showFeedback('Informe um CEP com exatamente 8 números.');
    cepInput.focus();
    return;
  }

  showFeedback();
  resultSection.hidden = true;
  setLoading(true);

  try {
    const address = await getAddressByCep(cep);
    renderAddress(address);
    showFeedback('Consulta realizada com sucesso.', 'success');
  } catch (error) {
    showFeedback(error.message || 'Ocorreu um erro inesperado.');
  } finally {
    setLoading(false);
  }
});

copyButton.addEventListener('click', async () => {
  if (!addressToCopy) return;

  try {
    await navigator.clipboard.writeText(addressToCopy);
    copyButton.textContent = 'Copiado!';
    window.setTimeout(() => {
      copyButton.textContent = 'Copiar endereço';
    }, 1500);
  } catch {
    showFeedback('Não foi possível copiar o endereço neste navegador.');
  }
});
