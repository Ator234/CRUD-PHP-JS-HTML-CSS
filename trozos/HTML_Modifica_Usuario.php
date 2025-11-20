<div class="contenedor-formulario">

	<form id="formulario1" name="formulario1" ENCTYPE="multipart/form-data" ACTION="" METHOD="POST" TARGET=""
		autocomplete="off" onsubmit="modificar(document.getElementById('codc').value);return false;">

		<legend class="leyenda">Modificación de Usuario: </legend><br>
		<div class="form-group">
			<label>Código:</label>
			<input class="input-control" type="number" id="codc" name="codc" min="1" max="9999" style="width: 25%"
				required autocomplete="off">
		</div>

		<div class="form-group">
			<label>Nombre:</label>
			<input class="input-control" id="nombre" name="nombre" maxlength="10" type="text" disabled style="width:45%"
				required>
		</div>

		<div class="form-group">
			<label>Fecha Alta:</label>
			<input class="input-control" id="fecha" name="fecha" type="date" value="" disabled
				style="width: 30%;cursor:pointer" required>
		</div>

		<div class="form-group">
			<label>Edad:</label>
			<input class="input-control" type="number" id="edad" name="edad" maxlength="3" disabled style="width:20%"
				required>
		</div>

		<div class="form-group">
			<label style="margin-right:3px">Provincia:</label>
			<select id="provincia" name="provincia" disabled required>
				<option value="" selected="selected"></option>
				<option value="ALBACETE">ALBACETE</option>
				<option value="CIUDAD REAL">CIUDAD REAL</option>
				<option value="CUENCA">CUENCA</option>
				<option value="GUADALAJARA">GUADALAJARA</option>
				<option value="TOLEDO">TOLEDO</option>
			</select>
		</div>

		<img id="img1" src="imagenes/usuario.png">

		<div class="form-group">
			<label>Imagen:</label>
			<input type="file" class="input-control" id="imagen" name="imagen" accept=".jpg"
				onchange="visualizo('imagen','img1')" disabled>
		</div>

		<div class="form-group">
			<div class="div-control" id="info" readOnly></div>
		</div>

		<div class="form-group" align="left">
			<button class="boton" id="boton1" type="reset" form="formulario1" onclick="pulso_limpiar(9);">
				<i class="fa fa-trash"></i> Limpiar
			</button>

			<button class="boton" id="boton2" form="formulario1" type="button" onclick="if(document.getElementById('codc').value!='')
				{ajaxjquery_consulta(document.getElementById('codc').value,9)}else{pasofoco('codc');};">
				<i class="fas fa-question"></i> Consulta
			</button>

			<button class="boton" id="boton3" form="formulario1" type="button"
				onclick="puedo_modificar(document.getElementById('codc').value);" disabled>
				<i class="fas fa-pencil-alt"></i> Modificar
			</button>

			<button class="boton" id="boton4" form="formulario1" type="submit" onclick="" disabled>
				<i class="fas fa-check"></i> Confirmar
			</button>
		</div>
	</form>