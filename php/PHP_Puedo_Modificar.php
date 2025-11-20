<?php 
// SALIDA-> 0 -> si el socio no existe
// SALIDA -> 99 -> SI EL SOCIO ESTÁ BLOQUEADO
// SALIDA-> 1 ->	si el socio existe->los datos del socio en formato "json"

require('../ficheros/conexion.php');

//RECUPERO DATOS DEL CLIENTE							
$v1=$_POST['parametro_codc'];


//CONSULTA A BDD
$consulta="SELECT * FROM bloqueados WHERE CODC=$v1;";

//RESULTADO DE CONSULTA
$resultado=mysqli_query($conexion,$consulta); 

//NUMERO DE RESULTADOS
$nregistros=mysqli_num_rows($resultado);

//NO ESTA BLOQUEADO
if($nregistros==0)
{
	//DOY DE ALTA AL USUARIO EN BLOQUEADOS
	$consulta="INSERT INTO bloqueados VALUES($v1,NOW())";
	mysqli_query($conexion,$consulta); 
	//CAMBIO SI ESTA BLOQUEADO
	$consulta="SELECT * FROM $tabla WHERE CODC=$v1";
	$resultado=mysqli_query($conexion,$consulta); 
	$registro=mysqli_fetch_array($resultado);
	//Si no es null porque existe un usuario con ese codc
	if($registro){
		$consulta="UPDATE $tabla SET BLOQUEO='1' WHERE CODC=$v1";
		mysqli_query($conexion,$consulta); 
		echo 1;
	}else{
		echo 0;
	}
}
else
{
	echo 99;
}

//CIERRO CONEXIÓN
mysqli_close($conexion); 
 ?>