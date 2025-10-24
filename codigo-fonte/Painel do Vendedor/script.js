 function atualizarStatus(idPedido, status) {
      const pedido = document.getElementById(idPedido);
      const statusElem = pedido.querySelector('.status');

      if (status === 'aceito') {
        statusElem.textContent = "Pedido Aceito ";
        statusElem.className = "status aceito";
      } else {
        statusElem.textContent = "Pedido Rejeitado ";
        statusElem.className = "status rejeitado";
      }
    }