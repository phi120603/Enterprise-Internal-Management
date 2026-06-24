import styles from "./ImageSourceChooserModal.module.css";
import { Modal, MODAL_WIDTH } from "../../feedback/modal/Modal";
import { Icon, ICON_KEYS } from "../../../ui/icon";
import { Button, BUTTON_VARIANTS } from "../../button/Button";
import {
  Text,
  TEXT_SIZES,
  TEXT_TONES,
  TEXT_WEIGHTS,
} from "../../../typography/text";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const CK = LOCALE_KEYS.common.camera;

type ImageSourceChooserModalProps = {
  open: boolean;
  onClose: () => void;
  onChooseCamera: () => void;
  onChooseUpload: () => void;
};

export function ImageSourceChooserModal({
  open,
  onClose,
  onChooseCamera,
  onChooseUpload,
}: ImageSourceChooserModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={translateKey(CK.chooseSourceTitle)}
      width={MODAL_WIDTH.sm}
    >
      <div className={styles.body}>
        <Text
          as="p"
          textSize={TEXT_SIZES.sm}
          tone={TEXT_TONES.secondary}
          className={styles.description}
        >
          {translateKey(CK.chooseSourceDescription)}
        </Text>

        <div className={styles.options}>
          <Button
            type="button"
            variant={BUTTON_VARIANTS.ghost}
            className={styles.optionButton}
            onClick={onChooseCamera}
          >
            <Icon name={ICON_KEYS.camera} className={styles.optionIcon} />
            <Text textSize={TEXT_SIZES.md} weight={TEXT_WEIGHTS.semibold}>
              {translateKey(CK.takePhoto)}
            </Text>
          </Button>

          <Button
            type="button"
            variant={BUTTON_VARIANTS.ghost}
            className={styles.optionButton}
            onClick={onChooseUpload}
          >
            <Icon
              name={ICON_KEYS.uploadImage}
              className={`${styles.optionIcon} ${styles.optionIconUpload}`}
            />
            <Text textSize={TEXT_SIZES.md} weight={TEXT_WEIGHTS.semibold}>
              {translateKey(CK.uploadImage)}
            </Text>
          </Button>
        </div>
      </div>
    </Modal>
  );
}
