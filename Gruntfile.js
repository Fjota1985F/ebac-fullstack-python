module.exports = function (grunt) {
  grunt.initConfig({
    less: {
      producao: {
        files: {
          'dist/css/main.css': 'src/less/main.less'
        }
      }
    },
    uglify: {
      producao: {
        options: { compress: true, mangle: true },
        files: {
          'dist/js/main.min.js': ['src/js/main.js']
        }
      }
    }
  });

  grunt.loadNpmTasks('grunt-contrib-less');
  grunt.loadNpmTasks('grunt-contrib-uglify');
  grunt.registerTask('default', ['less:producao', 'uglify:producao']);
};
