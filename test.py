import time
from selenium import webdriver

driver = webdriver.Chrome('C:/webdrivers/chromedriver.exe') 
driver.delete_all_cookies()
driver.get('http://blazingsun.space');
)