const { src, dest, parallel, series, watch } = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const terser = require('gulp-terser');
const sharp = require('sharp');
const { Transform } = require('node:stream');

function estilos() {
  return src('src/scss/main.scss')
    .pipe(sass({ style: 'compressed' }))
    .pipe(dest('dist/css'));
}

function scripts() {
  return src('src/js/**/*.js')
    .pipe(terser())
    .pipe(dest('dist/js'));
}

function imagens() {
  return src('src/images/**/*.{jpg,jpeg,png}', { encoding: false })
    .pipe(new Transform({
      objectMode: true,
      transform(file, _, done) {
        const image = sharp(file.contents);
        const encoder = file.extname.toLowerCase() === '.png'
          ? image.png({ palette: true, quality: 90, compressionLevel: 9 })
          : image.jpeg({ quality: 78, mozjpeg: true });

        encoder.toBuffer().then(buffer => {
          if (buffer.length < file.contents.length) file.contents = buffer;
          done(null, file);
        }, done);
      }
    }))
    .pipe(dest('dist/images'));
}

function observar() {
  watch('src/scss/**/*.scss', estilos);
  watch('src/js/**/*.js', scripts);
  watch('src/images/**/*.{jpg,jpeg,png}', imagens);
}

const build = parallel(estilos, scripts, imagens);
exports.estilos = estilos;
exports.scripts = scripts;
exports.imagens = imagens;
exports.default = build;
exports.watch = series(build, observar);
