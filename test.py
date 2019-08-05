import time


driver = webdriver.Chrome('C:/webdrivers/chromedriver.exe') 
driver.delete_all_cookies()
driver.get('http://blazingsun.space');
driver.refresh()