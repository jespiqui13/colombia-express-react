import java.sql.*;

public class JDBC_nuevo {

    public static void main(String[] args) {

        String usuario = "root";
        String password = "";
        String url = "jdbc:mysql://localhost:3306/db_ejercicioproyecto";

        try {
            Class.forName("com.mysql.cj.jdbc.Driver");

            Connection conexion = DriverManager.getConnection(url, usuario, password);
            System.out.println("Conexion exitosa");

            Statement statement = conexion.createStatement();

            // INSERTAR
            String insertar_1 = "INSERT INTO usuario( `id_usuario`, `nombre`, `tipo`, `correo`, `identificacion`)"
                    + "VALUES (NULL, 'Paola Contreras','Administradora','pao12@gmail.com','22655902')";
            statement.executeUpdate(insertar_1);
            System.out.println("Usuario Ingresado");

            // SEGUNDO INSERT
            String insertar_2 = "INSERT INTO usuario( `id_usuario`, `nombre`, `tipo`, `correo`, `identificacion`)"
                    + " VALUES (NULL, 'Carlos Rodriguez','Empleado','carlitos121@gmail.com','1908754526')";
            statement.executeUpdate(insertar_2);
            System.out.println("Usuario Ingresado");

            // tercer INSERT
            String insertar_3 = "INSERT INTO usuario( `id_usuario`, `nombre`, `tipo`, `correo`, `identificacion`)"
                    + " VALUES (NULL, 'Yulieth Marquez','clienta','yuli35@hotmail.com','28789753')";
            statement.executeUpdate(insertar_3);
            System.out.println("Usuario Ingresado");

            // cuarto INSERT
            String insertar_4 = "INSERT INTO usuario( `id_usuario`, `nombre`, `tipo`, `correo`, `identificacion`)"
                    + " VALUES (NULL, 'jhon Pirela','Empleado','jhonfe14@gmail.com','72273718')";
            statement.executeUpdate(insertar_4);
            System.out.println("Usuario Ingresado");        
            
            // quinto INSERT
            String insertar_5 = "INSERT INTO usuario( `id_usuario`, `nombre`, `tipo`, `correo`, `identificacion`)"
                    + " VALUES (NULL, 'Alejandra Martinez','Clienta','alejita25@hotmail.com','1908774526')";
            statement.executeUpdate(insertar_5);
            System.out.println("Usuario Ingresado"); 
            
            // sexto INSERT
            String insertar_6 = "INSERT INTO usuario( `id_usuario`, `nombre`, `tipo`, `correo`, `identificacion`)"
                    + " VALUES (NULL, 'Margarita Solano','Empleada','margui176@hotmail.com','12014789534')";
            statement.executeUpdate(insertar_6);
            System.out.println("Usuario Ingresado");        

            // CONSULTA
            String  sql = "SELECT * FROM usuario";
            ResultSet rs = statement.executeQuery(sql);
            System.out.println("Lista de usuarios:");

            while (rs.next()) {
                int id_usuario = rs.getInt("id_usuario");
                String nombre = rs.getString("nombre");
                String tipo = rs.getString("tipo");
                String correo = rs.getString("correo");
                String ident = rs.getString("identificacion");
                
                System.out.println("ID: " + id_usuario + " | Nombre: " + nombre + " | Tipo: " + tipo + " | Correo: " + correo + " | Identificación: " + ident); 
            }

            // ACTUALIZAR
            String actualizar = "UPDATE usuario SET `nombre`='Maria Ordoñez', "
                    + "tipo='Empleado' WHERE id_usuario='2'";
            statement.executeUpdate(actualizar);
            System.out.println("Registro actualizado");

            // ELIMINAR
            String eliminar = "DELETE FROM usuario WHERE id_usuario='4'";
            statement.executeUpdate(eliminar);
            System.out.println("Registro eliminado");

            rs.close();
            statement.close();
            conexion.close();

            System.out.println("Conexion cerrada");

        } catch (ClassNotFoundException e) {
            System.out.println("Error Driver: " + e.getMessage());

        } catch (SQLException e) {
            System.out.println("Error SQL: " + e.getMessage());
        }
    }
}