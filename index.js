const alunos = [
    { nome: 'Ana', nota: 8.5 },
    { nome: 'Caio', nota: 5.9 },
    { nome: 'Eva', nota: 6 },
    { nome: 'Luís', nota: 4 }
];

const filtrarAprovados = turma => turma.filter(({ nota }) => nota >= 6);

console.log(filtrarAprovados(alunos));
