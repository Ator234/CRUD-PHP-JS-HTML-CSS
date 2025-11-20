<div class="contenedor-formulario">
	<form id="formulario1" name="formulario1" ENCTYPE="multipart/form-data" ACTION="" METHOD="POST" TARGET=""
		autocomplete="off" onsubmit="ajaxjquery_alta();return false;">
		<legend class="leyenda">Alta de Usuario: </legend><br>

		<div class="form-group">
			<label>Código:</label>
			<input class="input-control" id="codc" name="codc" type="number" id="codc" name="codc" min="1" max="9999"
				step="1" style="width: 25%" required autocomplete="off" autofocus>
		</div>

		<div class="form-group">
			<label>Nombre:</label>
			<input class="input-control" id="nombre" name="nombre" maxlength="10" style="width:60%" required
				autocomplete="off">
		</div>

		<div class="form-group">
			<label>Fecha Alta:</label>
			<input class="input-control" type="date" id="fecha" name="fecha" required
				value="<?php echo date('Y-m-d'); ?>" style="width:45%;cursor:pointer">
		</div>

		<div class="form-group">
			<label>Edad:</label>
			<input class="input-control" type="number" id="edad" name="edad" min="1" max="120" step="1"
				style="width:20%" required autocomplete="off">
		</div>

		<div class="form-group">
			<label style="margin-right:3px">Provincia:</label>
			<select id="provincia" name="provincia">
				<option value="ALBACETE">ALBACETE</option>
				<option value="CIUDAD REAL">CIUDAD REAL</option>
				<option value="CUENCA" selected="selected">CUENCA</option>
				<option value="GUADALAJARA">GUADALAJARA</option>
				<option value="TOLEDO">TOLEDO</option>
			</select>
		</div>

		<img id="img1" style="margin-top:8px" src="imagenes/usuario.png">

		<div class="form-group">
			<label>Imagen:</label>
			<input type="file" class="input-control" id="imagen" name="imagen" required accept=".jpg"
				onchange="visualizo('imagen','img1')">
		</div>

		<div class="form-group">
			<div class="div-control" id="info"></div>
		</div>

		<div class="form-group" align="left">
			<button class="boton" id="boton1" form="formulario1" type="reset"
				onclick="pasofoco('codc');limpio_info();document.getElementById('img1').src='imagenes/usuario.png';">
				<i class="fa fa-trash"></i> Limpiar
			</button>
			<button class="boton" id="boton2" form="formulario1" type="submit" onclick="">
				<i class="fas fa-pencil-alt"></i> Alta
			</button>
		</div>
	</form>