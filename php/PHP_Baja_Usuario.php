<?php 
// 0 -> el usuario no existe
// 1 -> el usuario se ha borrado
// 99 -> el registro está bloqueado y no se puede borrar

require('../ficheros/conexion.php');

//RECUPERO PRAMETRO
$v1=$_POST['parametro_codc'];

//BUSCO REGISTRO EN LA BDD
$consulta="SELECT * FROM $tabla WHERE CODC=$v1";
$resultado=mysqli_query($conexion,$consulta); 
$nregistros=mysqli_num_rows($resultado);

//COMPRUEBO SI EXISTE
if ($nregistros==0)
{
	echo 0;
}
else
{
	//SI EXISTE BORRO
	$consulta="DELETE FROM $tabla WHERE CODC=$v1 AND BLOQUEO='0'";
	mysqli_query($conexion,$consulta);
	$registros_borrados=mysqli_affected_rows($conexion);

	if ($registros_borrados==0)
	{
		echo 99;
	}	
	else
	{
		echo $registros_borrados;
	}
}	

// cerramos la conexión con la base de datos
mysqli_close($conexion);
?>