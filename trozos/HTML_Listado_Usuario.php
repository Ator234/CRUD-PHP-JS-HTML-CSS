<div class="contenedor4">

	<div class="contenedor5">
		<button class="boton" id="boton5" type="button"
			onclick="ajaxjquery_listado(document.getElementById('criterio1').value,document.getElementById('provincia2').value);">
			<i class="fas fa-question"></i> Iniciar Listado
		</button>

		<button class="boton" id="boton6" type="button" disabled onclick="borrarMarcados();">
			<i class="fas fa-question"></i> Borrar Marcados
		</button>
	</div>

	<div class="contenedor6">
		<div id="centro"><label id="c1">Ordenar:</label>
			<select id="criterio1" name="criterio1"
				onchange="ajaxjquery_listado(document.getElementById('criterio1').value,document.getElementById('provincia2').value);">
				<option value="CODC">CODC</option>
				<option value="NOMBRE" selected="selected">NOMBRE</option>
				<option value="FECHA">FECHA</option>
				<option value="EDAD">EDAD</option>
			</select>
		</div>

		<div id="centro"><label id="c2">Provincia:</label>
			<select id="provincia2" name="provincia2"
				onchange="ajaxjquery_listado(document.getElementById('criterio1').value,document.getElementById('provincia2').value);">
				<option value="1" selected="selected">TODAS</option>
				<option value="ALBACETE">ALBACETE</option>
				<option value="CIUDAD REAL">CIUDAD REAL</option>
				<option value="CUENCA">CUENCA</option>
				<option value="GUADALAJARA">GUADALAJARA</option>
				<option value="TOLEDO">TOLEDO</option>
			</select>
		</div>

		<div id="info2" readOnly></div>

	</div>
	<div id="pongotabla" name="pongotabla">
	</div>
</div>