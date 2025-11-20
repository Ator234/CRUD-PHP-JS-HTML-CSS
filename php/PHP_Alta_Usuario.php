<?php 

//conexión con la base de datos
require('../ficheros/conexion.php');

// configuramos la librería para que se puedan tratar errores
mysqli_report(MYSQLI_REPORT_ERROR|MYSQLI_REPORT_OFF);

//TRATO LA IMAGEN PARA SUBIRLA A LA BDD
$la_foto = file_get_contents($_FILES['imagen']['tmp_name']);
$v6 = addslashes($la_foto);

//RECUPERO EL RESTO DE DATOS 
$v1=$_POST['codc']; 
$v2=strtoupper($_POST['nombre']);
$v3=$_POST['fecha'];
$v4=$_POST['edad'];
$v5=$_POST['provincia'];

//LA CONSULTA
$consulta="INSERT $tabla (CODC,NOMBRE,FECHA,EDAD,PROVINCIA,IMAGEN,BLOQUEO) VALUES ($v1,'$v2','$v3',$v4,'$v5','$v6','0')";

//REALIZO LA CONSULTA
@mysqli_query($conexion,$consulta);

//SI NO HAY ERROR
if (mysqli_errno($conexion)==0)
{
	echo 0;
}
else 
{
	echo 1;
}	

//CIERRO CONSULTA
mysqli_close($conexion); 
?>
