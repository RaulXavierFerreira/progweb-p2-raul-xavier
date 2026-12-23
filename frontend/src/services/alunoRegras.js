export function prepararAluno({ nome = '', cpf = '', email = '' }) {
  const nomeLimpo = nome.trim();
  const cpfLimpo = cpf.trim();
  const apenasDigitosCpf = cpfLimpo.replace(/\D/g, '');
  const emailLimpo = email.trim();

  if (nomeLimpo.length < 3) {
    throw new Error('Informe o nome completo do aluno (mínimo 3 caracteres).');
  }

  if (apenasDigitosCpf.length !== 11) {
    throw new Error('O CPF deve conter exatamente 11 números.');
  }

  if (emailLimpo && !emailLimpo.includes('@')) {
    throw new Error('Informe um e-mail válido ou deixe o campo em branco.');
  }

  const cpfFormatado = apenasDigitosCpf.replace(
    /(\d{3})(\d{3})(\d{3})(\d{2})/,
    '$1.$2.$3-$4'
  );

  return {
    nome: nomeLimpo,
    cpf: cpfFormatado,
    email: emailLimpo,
  };
}