const API_BASE_URL = 'https://viacep.com.br/ws';

export const getAddressByCep = async (cep) => {
  const response = await fetch(`${API_BASE_URL}/${cep}/json/`);

  if (!response.ok) {
    throw new Error('Não foi possível acessar a API. Tente novamente.');
  }

  const data = await response.json();

  if (data.erro) {
    throw new Error('CEP não encontrado. Verifique os números informados.');
  }

  return data;
};
