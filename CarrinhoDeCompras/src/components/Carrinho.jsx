
import styles from './Carrinho.module.css';

const Carrinho = ({ itensNoCarrinho }) => {
  const total = itensNoCarrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0);

  return (
    <div className={styles.containerCarrinho}>
      <h2>Resumo da Compra </h2>

      {itensNoCarrinho.length === 0 ? (
        <p>O carrinho está vazio.</p>
      ) : (
        <div className={styles.listaProdutos}>
          {itensNoCarrinho.map((item) => (
            <div key={item.id} className={styles.cardItem}>
              <img src={item.imagem} alt={item.nome} className={styles.fotoProduto} />

              <div className={styles.infoProduto}>
                <h3>{item.nome}</h3>
                <p>Quantidade: {item.quantidade}</p>
                <p>Preço unitário: R$ {item.preco.toFixed(2)}</p>
              </div>

              <span className={styles.precoBox}>
                R$ {(item.preco * item.quantidade).toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      )}

      <hr className={styles.linhaDivisoria} />

      <div className={styles.totalBox}>
        <span>Total</span>
        <strong className={styles.valorDestaque}>R$ {total.toFixed(2)}</strong>
      </div>

      <button className={styles.botaoFinalizar}>
        Finalizar Compra
      </button>
    </div>
  );
};

export default Carrinho;