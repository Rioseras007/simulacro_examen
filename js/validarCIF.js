


function esCif(cadenaCIF){


par=0;
impar=0;
letrasVALIDAS="ABCDEFGHKLMNPQS";


if( cadenaCiF.length !=9) {

// Un Cif ha de tener 9 digitos

return false;

}

// Si hemos pado la primera criba verificamos que el resto del CIF
// es correcto sergún el algoritmo que usa Hacienda

for (indice=2; indice<8 ; indice+=2){

 par=par + parseInt (cadenaCIF.charAt(indice));

}

for (indice=1; indice<9 ; indice+=2) {

  dobleIMPARES=2 * parseInt(cadenaCIF.charAt(indice));

  if(dobleIMPARES>9)
    dobleIMPARES= 1+(dobleIMPARES-10); impar= impar+ dobleIMPARES;

}

parcial= par + impar;
control=(10-(parcial % 10));
if(control==10)
    control=0;

if (control=cadenaCIF.charAt(8)){

  //Si esto ultimo no se cumple el CIF no es valido

  return false;

}

return true;

}















































}