<?php 
// SALIDA-> 0 -> si el socio no existe
// SALIDA->si el socio existe->los datos del socio en formato "json"


require('../ficheros/conexion.php');

//RECOJO DATOS DEL CLIENTE									
$v1=$_POST['parametro_codc'];


//HAGO CONSULTA
$consulta="SELECT * FROM $tabla WHERE CODC=$v1;";

//GUARDO RESULTADO DE CONSULTA
$resultado=mysqli_query($conexion,$consulta); 

//NUMERO DE RESULTADOS OBTENIDOS
$nregistros=mysqli_num_rows($resultado);

//SI ES UNO (LO HE ENCONTRADO)
if($nregistros==1)
{
			//ACCEDO A LOS DATOS
			$registro = mysqli_fetch_array($resultado);

			//LO ALAMACENO EN EL ARRAY
			$json_data_cliente = array();
			
			$json_data_cliente["elnombre"] = $registro["NOMBRE"];
			$json_data_cliente["laedad"] = $registro["EDAD"];
	
			$fechaaux=date("Y-m-d", strtotime($registro["FECHA"]));
			$json_data_cliente["lafecha"] = $fechaaux;
			
			// te hará falta más adelante
			$json_data_cliente["laprovincia"] = $registro["PROVINCIA"];
			// te hará falta más adelante
			$json_data_cliente["laimagen"] = base64_encode($registro["IMAGEN"]);
			
			//CABECERAS Y ENVIO JSON
			header("Content-type:application/json; charset = utf-8"); 
			echo json_encode($json_data_cliente);
}
else
{
			echo 0;
}

//CIERRO CONEXION
mysqli_close($conexion); 
 ?>