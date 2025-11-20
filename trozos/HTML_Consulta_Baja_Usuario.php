<div class="contenedor-formulario">

	<form id="formulario1" name="formulario1" ENCTYPE="multipart/form-data" ACTION="" METHOD="POST" TARGET=""
		autocomplete="off" onsubmit="ajaxjquery_consulta(document.getElementById('codc').value,1);return false;">

		<legend class="leyenda">Consulta-Baja de Usuario: </legend><br>
		<div class="form-group">
			<label>Código:</label>
			<input class="input-control" type="number" id="codc" name="codc" min="1" max="9999" style="width: 25%"
				required autocomplete="off" autofocus>

			<div><button type="button" id="banterior" disabled
					onclick="ajaxjquery_anterior(document.getElementById('codc').value,1);"><i
						class="fas fa-arrow-left"></i></button>

				<button type="button" id="bsiguiente" disabled
					onclick="ajaxjquery_siguiente(document.getElementById('codc').value,1);"><i
						class="fas fa-arrow-right"></i></button>
			</div>
		</div>

		<div class="form-group">
			<label>Nombre:</label>
			<input class="input-control" id="nombre" name="nombre" maxlength="15" disabled style="width:45%">
		</div>

		<div class="form-group">
			<label>Fecha Alta:</label>
			<input class="input-control" id="fecha" name="fecha" disabled style="width: 30%">
		</div>

		<div class="form-group">
			<label>Edad:</label>
			<input class="input-control" type="number" id="edad" name="edad" maxlength="3" disabled style="width:20%">
		</div>

		<div class="form-group">
			<label>Provincia:</label>
			<input class="input-control" id="provincia" name="provincia" disabled style="width:40%">
		</div>

		<img id="img1" src="imagenes/usuario.png">

		<div class="form-group">
			<div class="div-control" id="info" readOnly></div>
		</div>

		<div class="form-group" align="left">
			<button class="boton" id="boton1" type="reset" form="formulario1" onclick="pulso_limpiar(1);">
				<i class="fa fa-trash"></i> Limpiar
			</button>

			<button class="boton" id="boton2" form="formulario1" type="submit" onclick="">
				<i class="fas fa-question"></i> Consulta
			</button>

			<button class="boton" id="boton3" type="button" disabled
				onclick="ajaxjquery_baja(document.getElementById('codc').value);">
				<i class="fas fa-trash-alt"></i> Borrar
			</button>
		</div>
	</form>