<?php
// SALIDA-> 0 -> si el socio siguiente no existe
// SALIDA->si el socio existe->los datos del socio en formato "json"

require('../ficheros/conexion.php');

//DATOS DEL CLIENTE								
$v1 = $_POST['parametro_codc'];

//CONSULTA
$consulta = "SELECT * FROM $tabla WHERE CODC<$v1 ORDER BY CODC DESC LIMIT 2;";

//EJECUTO CONSULTA
$resultado = mysqli_query($conexion, $consulta);

//ARRAY CON LOS DATOS DEL USUARIO
$data_cliente = array();
//ARRAY CON DATOS DE USUARIO
$data_clientes = array();

if (isset($resultado)) {
        $nregistros = mysqli_num_rows($resultado);
} else {
        $nregistros = 0;
}

if ($nregistros > 0) {
        // me posiciono sobre el primer registro
        $registro = mysqli_fetch_array($resultado);
        while ($registro) {
                // borramos lo que hubiese antes almacenado
                $data_cliente = array();
                // recuperamos los datos de 1 registro
                $data_cliente["elcodc"] = $registro["CODC"];
                $data_cliente["elnombre"] = $registro["NOMBRE"];
                $fechaaux = date("Y-m-d", strtotime($registro["FECHA"]));
                $data_cliente["lafecha"] = $fechaaux;
                $data_cliente["laedad"] = $registro["EDAD"];
                $data_cliente["laprovincia"] = $registro["PROVINCIA"];
                $data_cliente["laimagen"] = base64_encode($registro["IMAGEN"]);

                // meto el registro en el array donde vamos almacenando todos
                $data_clientes[] = $data_cliente;

                //PASO AL SIGUIENTE REGISTRO
                $registro = mysqli_fetch_array($resultado);
        }
        //CABECERAS Y DEVOLVER JSON
        header("Content-type:application/json; charset = utf-8");
        echo json_encode($data_clientes);
} else {
        echo 0;
}

//CERRAMOS CONEXIÓN
mysqli_close($conexion);
?>