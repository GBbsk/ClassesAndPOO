import crypto from 'crypto';

/**
 * Gera um UUID aleatório como base para os IDs
 * @returns {string} UUID v4
 */
function baseId() {
  return crypto.randomUUID();
}

/**
 * Gera um ID único para produtos
 * Formato: PROD-{uuid}
 * @returns {string} ID do produto
 */
export function gerarIdProduto() {
  return `PROD-${baseId()}`;
}

/**
 * Gera um ID único para carrinhos
 * Formato: CART-{uuid}
 * @returns {string} ID do carrinho
 */
export function gerarIdCarrinho() {
  return `CART-${baseId()}`;
}

/**
 * Gera um ID único para clientes
 * Formato: CLI-{uuid}
 * @returns {string} ID do cliente
 */
export function gerarIdCliente() {
  return `CLI-${baseId()}`;
}