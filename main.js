const form = document.querySelector('#formulario');

form.addEventListener('submit',function(e){
  e.preventDefault();
  const inputpeso =e.target.querySelector('#peso');
  const inputaltura = e.target.querySelector('#altura');

  const peso= Number(inputpeso.value);
  const altura= Number(inputaltura.value); 

const imc = getimc(peso,altura);
const msg = `Seu IMC é:${imc}`
  setResultado(msg,true)
  if(!peso){
    setResultado(`Peso Invalido`,false)
    return;
  }
  else if (!altura){
    setResultado('Altura Invalida!',false)
    return;
  }
  else if (imc<18.5){
    setResultado(`Magreza! Seu IMC é: ${imc}`,true)
    return;
  }
  else if (imc<=24.9){
    setResultado(`Normal! Seu IMC é: ${imc}`,true)
    return;
  }
  else if (imc<=29.9){
    setResultado(`SobrePeso! Seu IMC é : ${imc}`,true)
    return;
  }
  else if (imc<=39.9){
    setResultado(`Obesidade! Seu IMC é: ${imc}`,true)
    return;
  }
  else if (imc>40){
    setResultado(`Obesidade Grave! Seu IMC é: ${imc}`,true)
    return;
  }
  
  
  
  

});
  
function getimc(peso,altura){
  const imc = peso/altura**2;
  
  return imc.toFixed(2);
  
}


  function criaP(){
    const p = document.createElement('p');
    return p ;
  }
  function setResultado (msg,isvalid){
    const resultado= document.querySelector('#resultado');
    resultado.innerHTML='';
    const p =criaP();
    p.innerHTML=msg;
    resultado.appendChild(p);
  }


