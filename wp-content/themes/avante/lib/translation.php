<?php
function avante_theme_load() {
	load_theme_textdomain( 'avante', get_template_directory().'/languages' );
}
add_action( 'init', 'avante_theme_load' );
?>