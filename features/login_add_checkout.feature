Feature: Iniciar sesión, añadir al carrito y proceso de compra para Sauce Demo Para comprar productos 
Como cliente de Sauce Demo, quiero iniciar sesión, añadir artículos al carrito y finalizar la compra.

  Background:
    Given Al abrir el sitio web de Sauce Demo

  Escenario: Compra realizada con standard_user
    When Al iniciar sesión con "standard_user" y password "secret_sauce"
    Then Debería ver la página de productos.
    When Al añadir el producto "Sauce Labs Backpack" al carrito
    And Al abrir el carrito
    Then Debería ver "Sauce Labs Backpack" en el carrito
    When Al finalizar la compra con mi nombre "Erick", apellido "Gabriel" y código postal "12345"
    Then Debería completar la compra y ver la confirmación.

  Escenario: Las credenciales no válidas impiden el inicio de sesión
    When Al iniciar sesión con "invalid_user" y password "bad_password"
    Then debería ver un mensaje de error de inicio de sesión

  Escenario: El usuario bloqueado no puede iniciar sesión
    When Al iniciar sesión con "locked_out_user" y password "secret_sauce"
    Then Debería ver un mensaje de error de bloqueo
