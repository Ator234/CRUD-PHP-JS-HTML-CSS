//VARIABLES GLOBALES
var opcion_resaltada = -1;


//---------------------------------------------------
//---------------------------------------------------
//FUNCION RESALTO
function resalto(opcion) {
    if (opcion != opcion_resaltada) {
        document.getElementById(opcion).style.color = "aqua";
        if (opcion_resaltada > 0) { document.getElementById(opcion_resaltada).style.color = "white" };
        opcion_resaltada = opcion;
    }
}

//FUNCION RESALTO 2
function resalto2(opcion) {
    if (opcion != opcion_resaltada) {
        document.getElementById(opcion).style.color = "#F7DC6F";
    }
}

//FUNCION RESALTO 3
function resalto3(opcion) {
    if (opcion != opcion_resaltada) {
        document.getElementById(opcion).style.color = "white";
    }
}


//---------------------------------------------------
//---------------------------------------------------
//FUNCION CAMBIAR IMAGENES (RATON ENTRA)
function cambio_imagen1(objeto, nimagen) {
    document.getElementById(objeto).src = nimagen;
}

//FUNCION CAMBIAR IMAGEN (RATON SALE)
function cambio_imagen2(objeto, nimagen) {
    document.getElementById(objeto).src = nimagen;
}



//---------------------------------------------------
//---------------------------------------------------
//FUNCION QUE CARGA TROZOS DE PHP EN LA PÁGINA PRINCIPAL
//sigue lógica de las views de los frameworks
function cargo_trozo(paginaweb, objeto) {
    //MUESTRO UNA ESTRELLA QUE INDICA QUE ESTÁ CARGANDO
    $("#estrella").css({ "visibility": "visible" });

    //EL NOMBRE DEL TROZO DE HTML
    var url = paginaweb;

    //ESTO CARGARÁ LA PAGINA
    $('#cajapagina').load(url, {}, function () {
        //OCULTO ESTRELLA
        $("#estrella").css({ "visibility": "hidden" });

        //OBJETO INDCIA SI HAY QUE PONERLE EL FOCUS A ALGUN INPUT
        if (objeto != '') {
            document.getElementById(objeto).focus();
        }
    }
    );
}



//---------------------------------------------------
//---------------------------------------------------
//FUNCION PARA PONER FOCO EN INPUTS
function pasofoco(objeto) {
    document.getElementById(objeto).focus();
    document.getElementById(objeto).select();
}



//---------------------------------------------------
//---------------------------------------------------
//FUNCION QUE BORRA LO QUE PONGA EN EL INPUT INFOS
function limpio_info() {
    document.getElementById('info').innerHTML = "";
}



//---------------------------------------------------
//---------------------------------------------------
//FUNCION PARA VER LA IMAGEN QUE HE CARGADO
function visualizo(objeto, pongo) {
    //COJO ARCHIVO DEL OBJETO
    var archivos = document.getElementById(objeto).files;

    //COMPRUEBO QUE EXISTAN LOS ARCHIVOS DE LA IMAGEN
    if (!archivos.length) {
        //SI NO PINTO LA IMAGEN POR DEFECTO
        document.getElementById(pongo).src = "imagenes/usuario.png";
        return;
    }

    //AHORA COGEMOS LA URL DONDE SE ENCUENTRA LA IMAGEN Y LA PONEMOS EN EL OBJETO
    var primerArchivo = archivos[0];
    var objectURL = URL.createObjectURL(primerArchivo);
    document.getElementById(pongo).src = objectURL;
}


//---------------------------------------------------
//---------------------------------------------------
//FUNCIÓN PARA OBTENER LA FECHA DE HOY
function fecha_hoy() {
    // creamos una variable (objetofecha) -> se inicializa con la fecha de hoy
    var date = new Date();
    // inicializamos esa variable "date" al día de hoy
    var day = date.getDate();
    // obtenemos MES (enero->0/diciembre->11)
    var month = date.getMonth() + 1;
    // obtenemos AÑO
    var year = date.getFullYear();
    // arreglamos longitudes
    if (month < 10) { month = "0" + month; }
    if (day < 10) { day = "0" + day; }
    // formato de fecha devuelto XXXX-XX-XX
    var hoy = year + "-" + month + "-" + day;
    return hoy;
}

//---------------------------------------------------
//---------------------------------------------------
//FUNCION PARA DAR DE ALTA
function ajaxjquery_alta() {
    //MUESTRO ESTRELLA
    $("#estrella").css("visibility", "visible");

    limpio_info();

    //INHABILITO BOTONES
    document.getElementById('boton1').disabled = true;
    document.getElementById('boton2').disabled = true;

    //CREO UN FORMDATA CON LOS DATOS
    var formData = new FormData(document.getElementById("formulario1"));

    //HAGO LLAMADA ASINCRONA AL SERVIDOR
    $.ajax({
        url: "php/PHP_Alta_Usuario.php",
        type: "POST",
        dataType: "HTML",
        data: formData,
        cache: false,
        contentType: false,
        processData: false
    })
        //CALLBACK
        .done(function (datos) {
            //OCULTO ESTRELLA
            $("#estrella").css("visibility", "hidden");

            //SE HA DADO DE ALTA CORRECTAMENTE
            if (datos == 0) {
                //MUESTRO LA INFORMACIÓN
                document.getElementById('info').innerHTML = "<b><font face='Calibri' color='green' size='4'>Socio dado de alta correctamente!!</font></b>";

                //RESETEO LA SITUACIÓN INICIAL
                document.getElementById('codc').value = "";
                document.getElementById('nombre').value = "";
                document.getElementById('fecha').value = fecha_hoy();
                document.getElementById('edad').value = "";
                document.getElementById('provincia').selectedIndex = 2;
                document.getElementById('imagen').value = "";
                document.getElementById('img1').src = "imagenes/usuario.png";

                // llamo a limpiar div "info" con un retardo de 4 seg
                setTimeout("limpio_info()", 4000);
                pasofoco('codc');
            }
            //NO SE PODIDO DAR DE ALTA
            else {
                //MUESTRO INFORMACION
                document.getElementById('info').innerHTML = "<b><font face='Calibri' color='red' size='4'>Error: CODC de socio ya existe!!</font></b>";
                pasofoco('codc');
            }

            // habilito botón limpiar
            document.getElementById('boton1').disabled = false;
            // habilito botón alta
            document.getElementById('boton2').disabled = false;
        });
}

//---------------------------------------------------
//---------------------------------------------------
//FUNCION DE CONSULTA
function ajaxjquery_consulta(elcodc, borro) {
    //LIMPIO INFO
    limpio_info();
    //MUESTRO ESTRELLA
    document.getElementById('estrella').style.visibility = 'visible';
    //INHABILITO BOTONES
    document.getElementById('boton2').disabled = true;
    document.getElementById('boton1').disabled = true;

    //CONSULTA ASINCRONA 
    $.post("php/PHP_Consulta_Usuario.php", { "parametro_codc": elcodc }, function (datos)
    //CALLBACK
    {
        // oculto estrella
        document.getElementById('estrella').style.visibility = 'hidden';

        if (datos != 0)
        // HAY REGISTRO -> socio encontrando
        {
            // escribo valores en las cajas de texto
            document.getElementById('nombre').value = datos.elnombre;
            //formateo la flecha
            let date = new Date(datos.lafecha);
            let formato = date.toISOString().split('T')[0];
            document.getElementById('fecha').value = formato;

            document.getElementById('edad').value = datos.laedad;
            document.getElementById('provincia').value = datos.laprovincia;
            document.getElementById('img1').src = "data:image/jpeg;base64," + datos.laimagen;

            //DESHABILITO BOTONES
            document.getElementById('codc').disabled = true;

            //SI HAY BOTON DE BORRAR LO HABILITO
            if (borro == 1 || borro == 9) { document.getElementById('boton3').disabled = false; }

            if (borro != 9) {
                //HABILITO BOTONES
                document.getElementById('bsiguiente').disabled = false;
                document.getElementById('banterior').disabled = false;
            }

        }
        else
        // NO HAY REGISTRO -> socio no encontrado
        {
            // pongo mensaje en div "info" 	
            document.getElementById('info').innerHTML = "<b><font face='Calibri' color='red' size='4'>Error: CODC: " + elcodc + " No existe!!</font></b>";
            pasofoco('codc');
            // habilito botón consulta 
            document.getElementById('boton2').disabled = false;
        }
        // habilito botón de limpiar 
        document.getElementById('boton1').disabled = false;
    });
}



//---------------------------------------------------
//---------------------------------------------------
//FUNCION DE DARLE AL BOTON DE LIMPIAR
function pulso_limpiar(borro) {
    // habilito caja de texto "codc" para que se pueda escribir en ella			
    document.getElementById('codc').disabled = false;
    // borro lo que hubiese en el div "info"
    limpio_info();
    // habilito consulta 
    document.getElementById('boton2').disabled = true;
    //  inhabilito botón de borrar
    // (según si llamo de baja o sólo consulta) 
    // más adelante -> programarás una consulta sin baja (aprovechamos código)
    if (borro == 1 || borro == 9) { document.getElementById('boton3').disabled = true; }

    document.getElementById('boton2').disabled = false;
    // deshabilitar botón anterior y siguiente

    if (borro != 9) {
        document.getElementById('bsiguiente').disabled = true;
        document.getElementById('banterior').disabled = true;
    }

    //borro la imagen
    document.getElementById('img1').src = "imagenes/usuario.png";

    // paso el foco a la caja de texto "codc"
    pasofoco('codc');
}



//---------------------------------------------------
//---------------------------------------------------
//FUNCION DE DARLE A SIGUIENTE
function ajaxjquery_siguiente(elcodc, borro) {
    //BORRO INFO
    document.getElementById('info').innerHTML = "";
    //VISUALIZO LA ESTRELLA
    document.getElementById('estrella').style.visibility = 'visible';
    //DESHABILITAR BOTON
    document.getElementById('boton1').disabled = true;
    
    //MIRO SI HAY BOTON DE BORRAR
    if (borro == 1) { document.getElementById('boton3').disabled = true; }

    //LLAMADA ASINCRONA
    $.post("php/PHP_Consulta_Siguiente_LIMIT_2.php", { "parametro_codc": elcodc }, function (datos)
    //CALLBACK
    {
        //OCULTO ESTRELLA
		document.getElementById('estrella').style.visibility='hidden';
		let longitudDatos = datos.length;
		if (longitudDatos>=1)
		//HAY UNO O MAS REGISTROS
		{
			if(datos[0].elcodc!=null){
			// escribo valores en las cajas de texto
			document.getElementById('codc').value=datos[0].elcodc;
			document.getElementById('nombre').value=datos[0].elnombre;
			document.getElementById('fecha').value=datos[0].lafecha;
			document.getElementById('edad').value=datos[0].laedad;
			document.getElementById('banterior').disabled=false;
			document.getElementById('provincia').value=datos[0].laprovincia;
			document.getElementById('img1').src="data:image/jpeg;base64,"+datos[0].laimagen;
			}	
			if(longitudDatos==1)
			//ES EL ULTIMO REGISTRO
			{
				// pongo mensaje en div "info" 	
				document.getElementById('info').innerHTML=
				"<b><font face='Calibri' color='red' size='4'>aviso: </font></b>"+
				"<font face='Calibri' color='green' size='4'>último registro!!</font>";		
				document.getElementById('bsiguiente').disabled=true;
			}		
		}
		else
		//NO HAY NINGUN REGISTRO
		{
			// pongo mensaje en div "info" 	
			document.getElementById('info').innerHTML=
			"<b><font face='Calibri' color='red' size='4'>aviso: </font></b>"+
			"<font face='Calibri' color='green' size='4'>último registro!!</font>";		
			document.getElementById('bsiguiente').disabled=true;
		}
		//habilito botones limpiar 
		document.getElementById('boton1').disabled=false;
		//HABILITO BORRAR SI HAY BOTON DE BORRAR
		if (borro==1) {document.getElementById('boton3').disabled=false;}
    });
}


//---------------------------------------------------
//---------------------------------------------------
//FUNCION DE DARLE A LA ANTERIOR
function ajaxjquery_anterior(elcodc, borro) {
    //BORRO INFO
    document.getElementById('info').innerHTML = "";
    //PINTO ESTRELLA
    document.getElementById('estrella').style.visibility = 'visible';
    //INHABILITO BOTON
    document.getElementById('boton1').disabled = true;
    
    //SEGUN SI HAY BOTON DE BORRAR DESHABILITO
    if (borro == 1) { document.getElementById('boton3').disabled = true; }

    //LLAMADA ASINCRONA
    $.post("php/PHP_Consulta_Anterior_LIMIT_2.php", { "parametro_codc": elcodc }, function (datos)
    //CALLBACK
    {
        //OCULTO ESTRELLA
		document.getElementById('estrella').style.visibility='hidden';
		let longitudDatos = datos.length;
		if (longitudDatos>=1)
		//HAY REGISTRO 1 O MAS 
		{
			if(datos[0].elcodc!=null){
			// escribo valores en las cajas de texto
			document.getElementById('codc').value=datos[0].elcodc;
			document.getElementById('nombre').value=datos[0].elnombre;
			document.getElementById('fecha').value=datos[0].lafecha;
			document.getElementById('edad').value=datos[0].laedad;
			document.getElementById('bsiguiente').disabled=false;
			document.getElementById('provincia').value=datos[0].laprovincia;
			document.getElementById('img1').src="data:image/jpeg;base64,"+datos[0].laimagen;	
			}
			if(longitudDatos==1)
			//NO HAY MAS REGISTROS SOLO QUEDABA ESE
			{
				// pongo mensaje en div "info" 	
				document.getElementById('info').innerHTML=
				"<b><font face='Calibri' color='red' size='4'>aviso: </font></b>"+
				"<font face='Calibri' color='green' size='4'>último registro!!</font>";		
				document.getElementById('banterior').disabled=true;
			}		
		}
		else
		//NO HABIA REGISTROS
		{
			// pongo mensaje en div "info" 	
			document.getElementById('info').innerHTML=
			"<b><font face='Calibri' color='red' size='4'>aviso: </font></b>"+
			"<font face='Calibri' color='green' size='4'>último registro!!</font>";		
			document.getElementById('banterior').disabled=true;
		}
		// habilito botones limpiar 
		document.getElementById('boton1').disabled=false;
		//SI HAY BOTON DE BORRAR LO HABILITO
		if (borro==1) {document.getElementById('boton3').disabled=false;}			
    });
}



//---------------------------------------------------
//---------------------------------------------------
//FUNCION DAR DE BAJA UN REGISTRO
function ajaxjquery_baja(elcodc) {
    // visualizo estrella
    document.getElementById('estrella').style.visibility = 'visible';
    //INAHBILITO BOTONES
    document.getElementById('boton3').disabled = true;
    document.getElementById('boton1').disabled = true;

    //LLAMADA ASINCRONA
    $.post("php/PHP_Baja_Usuario.php", { "parametro_codc": elcodc }, function (datos)
    //CALLBACK
    {
        //OCULTO ESTRELLA
        document.getElementById('estrella').style.visibility = 'hidden';

        //RESTABLEZCO SITUACION INICIAL
        document.getElementById('nombre').value = "";
        document.getElementById('fecha').value = "";
        document.getElementById('edad').value = "";
        document.getElementById('provincia').value = "";
        document.getElementById('img1').src = "imagenes/usuario.png";

        //INFORMO SEGÚN SITAUCIÓN
        if (datos == 1) { document.getElementById('info').innerHTML = "<b><font face='Calibri' color='green' size='4'>El CODC: " + elcodc + " se ha borrado con éxito!!</font><b>"; }
        else { document.getElementById('info').innerHTML = "<b><font face='Calibri' color='red' size='4'>Error: CODC: " + elcodc + " ya no existe!!</font><b>"; }

        // llamo a limpiar input "info" con un retardo de 5 seg
        setTimeout("limpio_info()", 5000);

        // habilito la caja de texto "codc" 			
        document.getElementById('codc').disabled = false;
        // borro contenido "codc"
        document.getElementById('codc').value = "";

        // habilito botones consulta y limpiar
        document.getElementById('boton2').disabled = false;
        document.getElementById('boton1').disabled = false;

        // deshabilitar botón anterior y siguiente
        document.getElementById('bsiguiente').disabled = true;
        document.getElementById('banterior').disabled = true;

        // deshabilito botón de borrar
        document.getElementById('boton3').disabled = true;

        // paso foco a "codc"
        pasofoco('codc');
    });
}


//---------------------------------------------------
//---------------------------------------------------
//FUNCION DE LISTADO
function ajaxjquery_listado(elcriterio1, elcriterio2) {
    //PINTO ESTRELLAS
    $("#estrella").css("visibility", "visible");

    document.getElementById('boton5').disabled = true;

    //VACIO EL DIV DONDE PINTO LA TABLA
    document.getElementById('pongotabla').innerHTML = "";

    //LLAMADA ASINCRONA A RECUPERAR TODOS LOS USUARIOS
    $.ajax({
        url: "php/PHP_Listado_Usuarios.php",
        type: "POST",
        dataType: "json",
        data: { "elcriterio-1": elcriterio1, "elcriterio-2": elcriterio2 },
    }).done(function (datos)
    //CALLBACK
    {
        //OCULTO ESTRELLA
        $("#estrella").css("visibility", "hidden");

        //CREO LA TABLA
        var elementos_tabla = datos.length;
        if (!elementos_tabla) { elementos_tabla = 0; }
        var jQueryTabla = $("<table></table>");
        // asigno ID a la tabla
        jQueryTabla.attr({ id: "latabla" });
        // introduzco la tabla en su contenedor
        $("#pongotabla").append(jQueryTabla);

        // **********cabecera TABLA************************
        var cabecera =
            "<caption>" + "<br>" + "<b>Registros en tabla Clientes: </b><label id='nelementos'>" + elementos_tabla + "</label><br><br></caption>" +
            "<thead>" +
            "<tr>" +
            "<th>Codc:</th>" +
            "<th>Nombre:</th>" +
            "<th>Fecha:</th>" +
            "<th>Edad:</th>" +
            "<th>Provincia:</th>" +
            "<th>Imagen:</th>" +
            "<th>Ajuste:</th>" +
            "<th>Borro:</th>" +
            "</tr>" +
            "</thead>";
        jQueryTabla.append(cabecera);
        // **********cabecera TABLA************************

        // ************cuerpo TABLA************************
        if (datos != null)
        // SI hay DATOS
        {
            for (var i = 0; i < elementos_tabla; i++) {
                var fila =
                    "<tbody>" +
                    "<tr>" +
                    "<td>" + datos[i].elcodc + "<br>" +
                    "<img id='laimagen' " +
                    "src='data:image/jpeg;base64," + datos[i].laimagen + "'>" +
                    "</td>" +
                    "<td>" + datos[i].elnombre + "</td>" +
                    "<td>" + datos[i].lafecha + "</td>" +
                    "<td>" + datos[i].laedad + "</td>" +
                    "<td>" + datos[i].laprovincia + "</td>" +
                    "<td>" +
                    "<img id='laimagen' " +
                    "src='data:image/jpeg;base64," + datos[i].laimagen + "'>" +
                    "</td>" +
                    "<td><input type='checkbox' id='marca' name='marca[]' value=" + datos[i].elcodc + "></td>" +
                    "<td><img id='papelera' onclick='borro_fila(this);' src='imagenes/papelera.png'></td>" +
                    "</tr>" +
                    "</tbody>";
                jQueryTabla.append(fila);
            };
            // ************cuerpo TABLA************************

            // ************footer TABLA************************
            var elfooter =
                "<tfoot>" +
                "<tr>" +
                "<th>Codc:</th>" +
                "<th>Nombre:</th>" +
                "<th>Fecha:</th>" +
                "<th>Edad:</th>" +
                "<th>Provincia:</th>" +
                "<th>Imagen:</th>" +
                "<th>Ajuste:</th>" +
                "<th>Borro:</th>" +
                "</tr>" +
                "</tfoot>";
            jQueryTabla.append(elfooter);
            // ************footer TABLA************************
        }
        // habilito botón listado y borrar marcados
        document.getElementById('boton5').disabled = false;
        document.getElementById('boton6').disabled = false;
    });
}


//---------------------------------------------------
//---------------------------------------------------
//FUNCION PARA BORRAR UNA FILA DE LA TABLA
function borro_fila(celda) {
    // puntero a la tabla html
    var table = document.getElementById("latabla");
    // obtengo la fila pulsada
    var fila_pulsada = celda.parentNode.parentNode.rowIndex;

    //BORRO LA FILA ASI PARA BORRAR LA FOTO TAMBIEN.
    var cod = table.rows[fila_pulsada].cells[0].textContent;

    ajaxjquery_baja_listado(cod, fila_pulsada);
}




//---------------------------------------------------
//---------------------------------------------------
//FUNCION PARA DAR DE BAJA DESDE EL LISTADO
function ajaxjquery_baja_listado(elcodc, la_fila_b) {
    // visualizo estrella
    document.getElementById('estrella').style.visibility = 'visible';
    ;
    // puntero a la tabla html
    var table = document.getElementById("latabla");

    //LLAMADA ASINCORNA A DAR DE BAJA
    $.post("php/PHP_Baja_Usuario.php", { "parametro_codc": elcodc }, function (datos)
    //CALLBACK
    {
        //MUESTRO INFORMACIÓN EN FUNCIÓN DEL RESULTADO
        if (datos == 0) {
            document.getElementById("info2").innerHTML = "El usuario ya no existe";
            setTimeout("document.getElementById('info2').innerHTML='';", 4000);
        } else if (datos == 99) {
            document.getElementById("info2").innerHTML = "El usuario está bloqueado";
            table.rows[la_fila_b].style.backgroundColor = "red";
        } else {
            table.rows.item(la_fila_b).remove();
            var nregistros = parseInt(document.getElementById("nelementos").innerHTML) - datos;
            document.getElementById("nelementos").innerHTML = nregistros;
        }
        document.getElementById('estrella').style.visibility = 'hidden';
    });
}

//---------------------------------------------------
//---------------------------------------------------
//FUNCION PARA BORRAR TODOS LOS MARCADOS
function borrarMarcados()
//****************************
{
    //PUNTERO A LA TABLA Y PINTO ESTRELLA
    var table = document.getElementById("latabla");
    document.getElementById('estrella').style.visibility = 'visible';

    //INCIALIZO STRING
    var cadena = "";

    //ARRAY CON LO ELEMENTOS MARCADOS
    var cajas = document.getElementsByName("marca[]");

    //GUARDO CUANTOS MARCADOS HAY PARA SABER SI HAY ALGUNO
    nmarcados = 0;

    //ME CREO UN STRING CON TODOS LOS CHECKS MARCADOS
    for (var i = 0; i < cajas.length; i++) {
        if (cajas[i].checked == true) {
            //IMPORTANTE QUE LO SEPARO CON "*"
            cadena += cajas[i].value + '*';
            nmarcados++;
        }

    }
    //BORO EL ULTIMO "*"		
    cadena = cadena.substring(0, cadena.length - 1);

    //AHORA HAGO LA LLAMADA ASINCRONA
    var ruta = "php/PHP_Borrar_Marcados.php";
    var fila_pulsada = 0;
    if (nmarcados > 0) {
        $.ajax({
            url: ruta,
            type: "POST",
            dataType: "json",
            data: { "cadena": cadena },
            success: function (datos) {
                document.getElementById('estrella').style.visibility = 'hidden';

                for (j = (cajas.length - 1); j >= 0; j--) {
                    if (cajas[j].checked == true) {
                        fila_pulsada = cajas[j].parentNode.parentNode.rowIndex;
                        table.rows.item(fila_pulsada).remove();
                    }
                }
                //Recogemos los registros que tenemos ahora
                var canActual = document.getElementById("nelementos").innerHTML;
                //Actualizamos la cantidad de registros que se muestran restando los registros afectados
                document.getElementById("nelementos").innerHTML = (canActual - datos);
            }
        });

    };
}


//---------------------------------------------------
//---------------------------------------------------
//FUNCION PARA SABER SI PUEDO MODIFICAR
function puedo_modificar(elcodc) {
    // visualizo estrella
    document.getElementById('estrella').style.visibility = 'visible';
    //alert(elcodc);
    document.getElementById('boton3').disabled = true;
    document.getElementById('boton1').disabled = true;

    //LLAMADA ASINCRONA
    $.post("php/PHP_Puedo_Modificar.php", { "parametro_codc": elcodc }, function (datos)
    //CALLBACK
    {
        document.getElementById('estrella').style.visibility = 'hidden';
        if (datos == 0) {
            document.getElementById('info').innerHTML = "<b><font face='Calibri' color='blue' size='4'>El usuario no existe!!</font><b>";
            document.getElementById('boton1').disabled = false;
            setTimeout("limpio_info()", 4000);
        } else if (datos == 99) {
            document.getElementById('info').innerHTML = "<b><font face='Calibri' color='blue' size='4'>El usuario está bloqueado!!</font><b>";
            document.getElementById('boton1').disabled = false;
            setTimeout("limpio_info()", 4000);
        } else {
            document.getElementById('boton4').disabled = false;
            document.getElementById('nombre').disabled = false;
            document.getElementById('fecha').disabled = false;
            document.getElementById('edad').disabled = false;
            document.getElementById('provincia').disabled = false;
            document.getElementById('imagen').disabled = false;
            pasofoco('nombre');
        }
    });
}



//---------------------------------------------------
//---------------------------------------------------
//FUNCION PARA MODFICAR
function modificar(elcodigo) {
    //Visualizo estrella
    $("#estrella").css("visibility", "visible");
    //Limpio info
    limpio_info();
    // inhabilito botón de confirmar modificacion
    document.getElementById('boton4').disabled = true;


    //Cojo info del formulario
    var formData = new FormData(document.getElementById("formulario1"));

    //Llamo a modifico que modificara a un socio
    $.ajax({
        url: "php/PHP-Modifico.php?elcodigousuario=" + elcodigo,
        type: "POST",
        dataType: "text",
        data: formData,
        cache: false,
        contentType: false,
        processData: false
    }).done(function (datos) {
        // oculto estrella
        $("#estrella").css("visibility", "hidden");
        // trato mensaje devuelto por el servidor
        if (datos.trim() === "1") {
            document.getElementById('info').innerHTML = "<b><font face='Calibri' color='green' size='4'>Socio modificado correctamente!!</font></b>";

            //PONGO LA SITUACION COMO TIENE QUE ESTAR
            document.getElementById('codc').disabled = false;
            document.getElementById('codc').value = "";
            document.getElementById('nombre').value = "";
            document.getElementById('fecha').value = "";
            document.getElementById('edad').value = "";


            document.getElementById('nombre').disabled = true;
            document.getElementById('fecha').disabled = true;
            document.getElementById('edad').disabled = true;
            document.getElementById('imagen').disabled = true;

            // situo el select en su valor predeterminado
            document.getElementById('provincia').selectedIndex = 1;
            document.getElementById('provincia').disabled = true;
            // borro fichero imagen seleccionado en el input file
            document.getElementById('imagen').value = "";
            // borro imagen del objeto img
            document.getElementById('img1').src = "imagenes/usuario.png";

            // llamo a limpiar div "info" con un retardo de 4 seg
            setTimeout("limpio_info()", 4000);
            pasofoco('codc');
        }
        else {
            document.getElementById('info').innerHTML = "<b><font face='Calibri' color='red' size='4'>Error nº: " + datos + "</font></b>";
            pasofoco('codc');
        }

        // habilito botón limpiar
        document.getElementById('boton1').disabled = false;
        // habilito botón alta
        document.getElementById('boton2').disabled = false;
    });
}
