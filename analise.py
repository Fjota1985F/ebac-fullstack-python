import csv
from argparse import ArgumentParser
import time
from datetime import datetime
from random import uniform

import matplotlib.pyplot as plt
import pandas as pd
import requests
import seaborn as sns


def extrair():
    url = 'https://api.bcb.gov.br/dados/serie/bcdata.sgs.4392/dados/ultimos/1'
    resposta = requests.get(url, params={'formato': 'json'}, timeout=30)
    resposta.raise_for_status()
    registro = resposta.json()[-1]
    base = float(registro['valor'])
    print('Referência BCB:', registro['data'], base)
    with open('taxa-cdi.csv', 'w', newline='', encoding='utf8') as arquivo:
        gravar = csv.writer(arquivo)
        gravar.writerow(['data', 'hora', 'taxa'])
        for i in range(10):
            agora = datetime.now()
            taxa = base + uniform(-0.5, 0.5)
            gravar.writerow([agora.strftime('%Y/%m/%d'),
                             agora.strftime('%H:%M:%S'), taxa])
            if i < 9:
                time.sleep(1)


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
    args = parser.parse_args()
    extrair()
    visualizar(args.titulo)
