let carrinho =[];
let total = 0;

function abrirloja(){
   
     document.getElementById("inicio").style.display="none";
     document.getElementById("loja").style.display="block";

}

  function adicionar(nome, preco){

       carrinho.push({
         nome:nome,
         preco:preco
 });

       total = total + preco;

       mostrarcarrinho();
  }

    function mostrarcarrinho(){
         
      let lista = document.getElementById("lista");

      lista.innerHTML="";

      carrinho.forEach((produto)=>{

         lista.innerHTML += `

         <div>${produto.nome}-${produto.preco} kz</div>
         `;
     });

         document.getElementById("total").innerText= "Total:" + total.toLocaleString("pt-PT") + "kz";
    }
    
     function comprar(){

          if (carrinho.length==0){

             alert(" o carrinho esta vazinho");

             return;

          }


           let mensagem = "Ola beauty secrets %0A%0Aquero comprar:%0A";

           carrinho.forEach((produto)=>{

                 mensagem += "- " + produto.nome + "(" + produto.preco + "kz)%0A";
           });

               mensagem += "%0ATotal:" + total + "kz";

               let numero = "946785070";

               window.open( "https://wa.me/ " + numero + "?text=" + mensagem, "_blank");

           

     }