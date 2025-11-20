<?php

// incluimos el fichero de conexión
require('../ficheros/conexion.php');

//CRITEORIOS PARA MOSTRAR, NO PUEDEN SER NULAS
$ordenacion=$_POST['elcriterio-1'];
$provincia=$_POST['elcriterio-2'];

//SI PROVINCIA ES UNO ES QUE QUIERO QUE ME LAS MUESTRE TODAS
if ($provincia==1)
{
	$consulta = "SELECT * FROM $tabla ORDER BY ".$ordenacion;
}
else
{
	$consulta = "SELECT * FROM $tabla WHERE PROVINCIA='".$provincia."' ORDER BY ".$ordenacion;	
}	

//CONSULTA A BDD
$resultado = mysqli_query($conexion,$consulta);

//ARRAY CON LOS DATOS DE CADA CLIENTES
$data_cliente = array();
//ARRAY DE CLIENTES
$data_clientes=array();

//COMPRUEBO QUE DEVUELVE ALGO LA CONSULTA
if (isset($resultado))
{
	$nregistros=mysqli_num_rows($resultado);
}
else
{
	$nregistros=0;
}

//SI HA DEVUELTO REGISTROS
if ($nregistros>0)
{
		//BUCLE PARA CREAR LA TABLA
		$registro = mysqli_fetch_array($resultado);
		while ($registro)
		{
			$data_cliente = array();
			$data_cliente["elcodc"] = $registro["CODC"];
			$data_cliente["elnombre"] = $registro["NOMBRE"];
			$fechaaux=date("d-m-Y", strtotime($registro["FECHA"]));
			$data_cliente["lafecha"] = $fechaaux;	
			$data_cliente["laedad"] = $registro["EDAD"];
			$data_cliente["laprovincia"] = $registro["PROVINCIA"];
			$data_cliente["laimagen"] = base64_encode($registro["IMAGEN"]);
			$data_clientes[]=$data_cliente;

			//MUEVO  EL PUNTERO DEL ARRAY UN PUESTO
			$registro = mysqli_fetch_array($resultado);
		}
		//CABECERAS
		header("Content-type:application/json; charset = utf-8"); 

		//DEVOLVEMOS EN FORMTA JSON
		echo json_encode($data_clientes);		
}
else
{
	echo 0;
}

//CIERRO CONEXION
 mysqli_close($conexion); 
?> 
