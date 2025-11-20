<?php
// SALIDA->1 : el usuario se ha modificado
// SALIDA-> el nº de error que se haya producido si no se modifica

require('../ficheros/conexion.php');

//GET
$v1=$_GET["elcodigousuario"];
//POST
$v2= strtoupper($_POST["nombre"]);
$v3=$_POST['fecha'];
$v4=$_POST['edad'];
$v5=$_POST['provincia'];

// comprobamos si hemos cambiado la imagen
if($_FILES['imagen']['tmp_name']!="")
{
		//*************************************************************************************
		//												TRATAMOS LA IMAGEN SELECCIONADA
		//*************************************************************************************
		$la_foto = file_get_contents($_FILES['imagen']['tmp_name']);
		$la_imagen=addslashes($la_foto);
		//*************************************************************************************
		//												FIN TRATAMIENTO IMAGEN SELECCIONADA
		//*************************************************************************************		
		$consulta = "UPDATE $tabla SET ";
		$consulta.= "NOMBRE='$v2',FECHA='$v3',EDAD=$v4,PROVINCIA='$v5',IMAGEN='$la_imagen',BLOQUEO='0' ";
		$consulta.= "WHERE (CODC=$v1)";
}
// no hemos cambiado la foto
else
{
		$consulta = "UPDATE $tabla SET ";
		$consulta.= "NOMBRE='$v2',FECHA='$v3',EDAD=$v4,PROVINCIA='$v5',BLOQUEO='0' ";
		$consulta.= "WHERE (CODC=$v1)";
}

mysqli_query($conexion,$consulta); 

$consulta="DELETE FROM bloqueados WHERE CODC=$v1";
mysqli_query($conexion,$consulta); 

//SI NO HAY ERROR
if (mysqli_errno($conexion)==0)
{
	echo 1;
}
else 
{
	// devuelvo el nº de error producido
	$numerror=mysqli_errno($conexion); 
	echo $numerror;
}	

//CIERRO CONEXIÓN
 mysqli_close($conexion); 
?>

