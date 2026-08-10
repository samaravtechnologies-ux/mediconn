<?php
define( 'WP_CACHE', true );
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the web site, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * MySQL settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://wordpress.org/support/article/editing-wp-config-php/
 *
 * @package WordPress
 */

// ** MySQL settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'purshotj_mcweb' );

/** MySQL database username */
define( 'DB_USER', 'mcweb_wp' );

/** MySQL database password */
define( 'DB_PASSWORD', '2!z06jYna' );

/** MySQL hostname */
define( 'DB_HOST', 'localhost' );

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',         '6n8nefeyzeiayespnwifkocwnqcb8ipjedf8x8mifxhgfv7yus5axx7awc8dwowp' );
define( 'SECURE_AUTH_KEY',  '0zkawpr6t2hmu53dyp9jaamxzv0wbxd9hlrjpaubeudpqwzmgwmk3eaif5duiy5w' );
define( 'LOGGED_IN_KEY',    'chdxbea5vw53dm1h1bwinsgbc12fifoo2vjp4bux1wn3hkufalp3a1wy4dfdmkub' );
define( 'NONCE_KEY',        '4rjclvynpmcswii9bqjhp3ivmnmcytwjaha0p9guigr8sgcjru241csrlb4hoijx' );
define( 'AUTH_SALT',        'mbk36k6smixwly02mzecpbrkxdnbrhl48j1qmih8b7dnlzqqtwtwcxtlihadswks' );
define( 'SECURE_AUTH_SALT', 'h4unbvu2dw9d8dqf8opktlyboffme03tu9cusqpohlvjzomibwifskcav7sov2ba' );
define( 'LOGGED_IN_SALT',   'uil3ko1fsk5o2za3aztrnclx7qclmlrqcfdhz6qkietjzo1x1exzg5gnpakgh7gg' );
define( 'NONCE_SALT',       'bqndjjmm0xmibmhxybfxfz4xyombs4vq2ofto58u2vo8ubrnfc4uk4g6ipntpvzy' );

/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 */
$table_prefix = 'wp9y_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://wordpress.org/support/article/debugging-in-wordpress/
 */
define( 'WP_DEBUG', false );

/* Add any custom values between this line and the "stop editing" line. */



/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';
