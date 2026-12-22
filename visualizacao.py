from argparse import ArgumentParser

import matplotlib.pyplot as plt
import pandas as pd
import seaborn as sns


def visualizar(nome):
    dados = pd.read_csv('taxa-cdi.csv')
    fig, eixo = plt.subplots(figsize=(10, 5), layout='constrained')
    sns.lineplot(data=dados, x='hora', y='taxa', marker='o', ax=eixo,
                 color='#17695f', sort=False)
    eixo.set(title=nome, xlabel='Horário da simulação',
             ylabel='Taxa simulada (%)')
    eixo.tick_params(axis='x', rotation=45)
    eixo.grid(axis='y', alpha=0.25)
    fig.savefig(f'{nome}.png', dpi=140)
    plt.close(fig)


if __name__ == '__main__':
    parser = ArgumentParser()
    parser.add_argument('titulo')
    visualizar(parser.parse_args().titulo)
