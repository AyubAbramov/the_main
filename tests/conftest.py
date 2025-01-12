# conftest.py — замените содержимое на это (копипаст)
import json
import os

from src.utils.db_manager import DBManager
from src.database import async_session_maker_null_pool

# Устанавливаем TEST mode ДО любых импортов из src
os.environ["MODE"] = "TEST"

import pytest
from httpx import AsyncClient, ASGITransport

from src.models import *
from src.config import settings
from src.main import app
from src.schemas.hotels import HotelAdd
from src.schemas.rooms import RoomAdd
from src.database import Base, engine_null_pool

#Pytest фикстуры позволяют
#1) Подготавливать окружение и инфраструктуру для тестов
#2) переиспользовать часто используемые данные (Сессия к Бд/ мок данные и др)

@pytest.fixture(scope="session", autouse=True)
def check_test_mode():
    assert settings.MODE == "TEST"

#Чтобы не повторять данный функционал множество раз
#Создадим отдельную функцию под названием db.
@pytest.fixture()
async def db():
    async with DBManager(session_factory=async_session_maker_null_pool) as db:
        yield db


@pytest.fixture(scope="session",autouse=True)
#Для того чтобы не прогонялись все тесты сразу
#Мы будем использовать scope="session", то у нас будет запускаться
#Тот тест, который мы запустили, а остальные будут в спячке
async def setup_database(check_test_mode):
    #Пишем здесь assert, если assert не сработает
    #То никакой код дальше не сработает
    print("Я ФИКСТУРА")
    assert settings.MODE == "TEST"
    
    async with engine_null_pool.begin() as conn:
        #у нас будут дропаться таблицы, только если мы будем
        #в тестовом окружении
        await conn.run_sync(Base.metadata.drop_all)
        await conn.run_sync(Base.metadata.create_all)
    
    #Открывает наши json файлы c помощью json
    #указываем путь и encoding(utf-8, потому что у нас кирилицца)
    with open("tests/mock_hotels.json", encoding="utf-8") as file_hotels:
        hotels = json.load(file_hotels)
    with open("tests/mock_rooms.json", encoding="utf-8") as file_rooms:
        rooms = json.load(file_rooms)
 
    #добавляем 2 переменные в которых передадим нашу схему данных
    hotels = [HotelAdd.model_validate(hotel) for hotel in hotels]
    rooms = [RoomAdd.model_validate(room) for room in rooms]

    #И в добавляем все данные которые мы передали в json
    #через метод add_bulk(позваляющий нам передать множество данных)
    async with DBManager(session_factory=async_session_maker_null_pool) as db_:
        await db_.hotels.add_bulk(hotels)
        await db_.rooms.add_bulk(rooms)
        await db_.commit()
        
@pytest.fixture           
async def add_data_json():
        #прочтем данные обоих файлов
        with open("src/tests/mock_hotels.json", encoding="utf-8") as f:
            hotels_data = json.load(f)
        
        with open("src/tests/mock_rooms.json", encoding="utf-8") as f:
            rooms_data = json.load(f)
        
        #вернем данные чтобы их можно было использовать в тестах
        return {
            "hotels": hotels_data,
            "rooms": rooms_data
        }

#autouse - можно не использовать, потому что мы его используем
# по назначению, в каком тесте он нужен, там его и будем использовать
@pytest.fixture(scope="session")
#ac - это AsyncClient
async def ac() -> AsyncClient:
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        yield ac


#pytest, автоматически запускает все фикстуры, у которых стоит autouse=True
@pytest.fixture(scope="session", autouse=True)
async def add_register_user(ac, setup_database):
   #Создаем асинхронный клиет для нашего API
    await ac.post(
        "/auth/register",
        json={
        "email": "baby@mail.com",
        "password": "1234"}
        )
