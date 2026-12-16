/* eslint-disable react/prop-types */
import { Card, Col, Row, Form, Alert } from "react-bootstrap";

const AdditionalConfig = ({ settings, setSettings }) => {
  const backGrounds = import.meta.glob("../../../../assets/backgroundScenes/*");
  return (
    <>
      <Card.Body className="text-light">
        <Form.Group className="mb-3">
          <Form.Label>Tamaño del TV</Form.Label>
          <Form.Select
            defaultValue={settings.sizeTV}
            onChange={(e) =>
              setSettings((prevSettings) => ({
                ...prevSettings,
                sizeTV: e.target.value,
              }))
            }
          >
            <option>Selecciona el tamaño del TV </option>
            <option value={"small"}>40 pulgadas (normal) </option>
            <option value={"normal"}>60 pulgadas (grande) </option>
            <option value={"big"}>80 pulgadas (muy grande)</option>
          </Form.Select>
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Posición del TV</Form.Label>
          <Form.Select
            defaultValue={settings.positionTV}
            onChange={(e) =>
              setSettings({
                ...settings,
                positionTV: e.target.value,
              })
            }
          >
            <option>Selecciona la altura del TV </option>
            <option value={"2"}>Sentado normal (normal)</option>
            <option value={"7"}>Reclinado (alto)</option>
            <option value={"15"}>Acostado (muy alto)</option>
          </Form.Select>
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Selecciona la imagen del entorno</Form.Label>
          <Form.Select
            defaultValue={settings.backGround}
            onChange={async (e) => {
              const importFunc = backGrounds[e.target.value];
              if (importFunc) {
                const image = await importFunc();
                setSettings({
                  ...settings,
                  backGround: image.default,
                });
              } else {
                setSettings({
                  ...settings,
                  backGround: e.target.value,
                });
              }
            }}
          >
            <option>Selecciona un fondo </option>
            <option value={"whitout"}>Sin imagen de fondo</option>
            {Object.keys(backGrounds).map((item, index) => (
              <option key={(item, index)} value={item}>
                {item
                  .split("/")
                  .reduce((x, y) => y)
                  .split(".")[0]
                  .split("-")
                  .join(" ")}
              </option>
            ))}
          </Form.Select>
        </Form.Group>
        <Form.Group className="mb-3">
          <Card>
            <Card.Header>
              <Form.Label>Opciones de luz de fondo</Form.Label>
            </Card.Header>
            <Card.Body>
              <Row xs={1} sm={2}>
                <Col>
                  <Form.Group className="mb-3">
                    <Form.Label>Selecciona un color</Form.Label>
                    <Form.Select
                      defaultValue={settings.fog.color || null}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          fog: {
                            ...settings.fog,
                            color: e.target.value,
                          },
                        })
                      }
                      style={{
                        backgroundColor: settings.fog.color,
                        color:
                          settings.fog.color === "white" ? "black" : "white",
                      }}
                    >
                      <option>Color</option>
                      {[
                        "white",
                        "black",
                        "red",
                        "blue",
                        "green",
                        "yellow",
                        "purple",
                        "orange",
                        "pink",
                        "brown",
                        "grey",
                        "cyan",
                        "magenta",
                        "lime",
                        "maroon",
                        "navy",
                        "olive",
                        "teal",
                        "aqua",
                        "blueviolet",
                        "brown",
                        "burlywood",
                        "cadetblue",
                        "chartreuse",
                        "chocolate",
                        "coral",
                        "cornflowerblue",
                        "crimson",
                        "cyan",
                        "darkblue",
                        "darkcyan",
                        "darkgoldenrod",
                        "darkgray",
                        "darkgreen",
                        "darkkhaki",
                        "darkmagenta",
                        "darkolivegreen",
                        "darkorange",
                        "darkorchid",
                        "darkred",
                        "darksalmon",
                        "darkseagreen",
                        "darkslateblue",
                        "darkslategray",
                        "darkturquoise",
                        "darkviolet",
                        "deeppink",
                        "deepskyblue",
                        "dimgray",
                        "dimgrey",
                        "dodgerblue",
                        "firebrick",
                        "forestgreen",
                        "fuchsia",
                        "gainsboro",
                        "ghost",
                      ].map((item, index) => (
                        <option
                          key={(item, index)}
                          value={item}
                          style={{
                            backgroundColor: item,
                            color: item === "white" ? "black" : "white",
                          }}
                        >
                          {item.toUpperCase()}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col>
                  <Form.Label>Intensidad</Form.Label>
                  <Form.Range
                    onChange={(e) => {
                      setSettings({
                        ...settings,
                        fog: {
                          ...settings.fog,
                          density: e.target.value,
                        },
                      });
                    }}
                    min={0}
                    max={0.03}
                    step={0.000000005}
                    defaultValue={settings.fog.density || 0.015}
                    type="form-range"
                    title="selecciona la intensidad"
                  />
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Form.Group>
        <Form.Group className="mb-3">
          <Card>
            <Card.Header>
              <Form.Label>Seguridad y pausas</Form.Label>
            </Card.Header>
            <Card.Body>
              <Form.Group className="mb-3">
                <Form.Label>Recordatorio de pausa cada (minutos)</Form.Label>
                <Form.Select
                  defaultValue={settings.breakInterval || 20}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      breakInterval: parseInt(e.target.value),
                    })
                  }
                >
                  <option value={10}>10 minutos</option>
                  <option value={15}>15 minutos</option>
                  <option value={20}>20 minutos (recomendado)</option>
                  <option value={30}>30 minutos</option>
                  <option value={60}>60 minutos</option>
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Tiempo máximo diario de terapia (minutos)</Form.Label>
                <Form.Select
                  defaultValue={settings.maxDailyTime || 60}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      maxDailyTime: parseInt(e.target.value),
                    })
                  }
                >
                  <option value={30}>30 minutos</option>
                  <option value={60}>60 minutos (recomendado)</option>
                  <option value={90}>90 minutos</option>
                  <option value={120}>120 minutos</option>
                </Form.Select>
              </Form.Group>
              <Alert variant="info">
                Se recomienda hacer pausas cada 20 minutos para evitar fatiga visual
                durante el tratamiento de ambliopía.
              </Alert>
            </Card.Body>
          </Card>
        </Form.Group>
        <Form.Group className="mb-3">
          <Card>
            <Card.Header>
              <Form.Label>Seguimiento clínico</Form.Label>
            </Card.Header>
            <Card.Body>
              <Form.Group className="mb-3">
                <Form.Label>Exportar registro de terapia</Form.Label>
                <p className="text-muted small">
                  Los registros se guardan localmente y pueden exportarse para compartir con el oftalmólogo.
                </p>
              </Form.Group>
            </Card.Body>
          </Card>
        </Form.Group>
      </Card.Body>
    </>
  );
};

export default AdditionalConfig;
