<?php

require('../ficheros/conexion.php');

$recibido=$_POST['cadena'];

//Ponemos lo que debemos añadir para que la consutla funcione
$anadido = " OR CODC=";

//DIVIDO POR EL CARACTER QUE PUSE
$partes = explode('*',$recibido);

//Creamos la primera parte de la consulta
$consulta="DELETE FROM $tabla WHERE CODC=";

//Realizamos el bucle parpa introducir cada uno de los elementos que queremos eliminar
foreach($partes as $parte){
    $consulta=$consulta.$parte.$anadido;
}

//Consultamos la longitud total del string
$longitud = strlen($consulta);
//Consultamos la longitud total del string que se añade en cada bucle
$resta = strlen($anadido);
//quitamos la parte añadida del string final de consulta
$consulta =substr($consulta,0,$longitud-$resta);


//Realizamos la consulta
mysqli_query($conexion,$consulta);

//Calculamos cuantos registros se han vistos afectados
$registros_borrados=mysqli_affected_rows($conexion);

//Devolvemos el total de registros afectados
echo $registros_borrados;

mysqli_close($conexion); 
?>