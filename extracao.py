import csv
import time
from datetime import datetime
from random import uniform

import requests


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


if __name__ == '__main__':
    extrair()
