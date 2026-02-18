import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { Button } from "primereact/button";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { UserSchema } from "../validation/UserSchema";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { Toast } from "primereact/toast";

function AddUser() {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(UserSchema),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      age: null,
    },
  });

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    if (id) {
      await axios.put(`/users/${id}`, data);
    } else {
      await axios.post("/users", data);
    }

    navigate("/");
  };

  const { id } = useParams();

  useEffect(() => {
    if (id) {
      axios.get(`/users/${id}`).then((res) => {
        Object.keys(res.data).forEach((key) => {
          setValue(key, res.data[key]);
        });
      });
    }
  }, [id, setValue]);

  return (
    <div className="container align-items-center ">
      <h2>{id ? "Edit User" : "Add User"}</h2>

      <form className="p-fluid" onSubmit={handleSubmit(onSubmit)}>
        <div className="field">
          <label>Name</label>
          <InputText {...register("name")} />
          <small className="p-error">{errors.name?.message}</small>
        </div>

        <div className="field">
          <label>User Name</label>
          <InputText {...register("username")} />
          <small className="p-error">{errors.username?.message}</small>
        </div>

        <div className="field">
          <label>Email</label>
          <InputText {...register("email")} />
          <small className="p-error">{errors.email?.message}</small>
        </div>

        <div className="field">
          <label>Age</label>
          <Controller
            name="age"
            control={control}
            render={({ field }) => (
              <InputNumber
                value={field.value}
                onValueChange={(e) => field.onChange(e.value)}
                className={errors.age ? "p-invalid" : ""}
              />
            )}
          />

          <small className="p-error">{errors.age?.message}</small>
        </div>

        <Button label="Save" icon="pi pi-check" />
      </form>
    </div>
  );
}

export default AddUser;
